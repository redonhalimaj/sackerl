import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  auth: vi.fn(),
  profile: {
    ensureHousehold: vi.fn(),
    getHousehold: vi.fn(),
    updateHousehold: vi.fn(),
    updateMe: vi.fn(),
  },
}));

vi.mock('../../lib/api-auth', () => ({
  getRequestAuthContext: mocks.auth,
  jsonResponse: (data: object, status = 200) => Response.json(data, { status }),
}));
vi.mock('../../lib/profile', () => ({ getWebProfileClient: () => mocks.profile }));

import { GET, PATCH } from './route';

function request(body: string): Request {
  return new Request('https://local.test/household', {
    body,
    headers: { 'Content-Type': 'application/json' },
    method: 'PATCH',
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  mocks.auth.mockResolvedValue({ accessToken: 'fixture-token', user: { id: 'fixture-user' } });
});

describe('GET /household', () => {
  it('returns the auth gate response before contacting a provider', async () => {
    mocks.auth.mockResolvedValue(
      Response.json({ error: 'Missing bearer token.' }, { status: 401 }),
    );
    const response = await GET(new Request('https://local.test/household'));

    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual({ error: 'Missing bearer token.' });
  });
});

describe('PATCH /household rejects unreadable bodies with 400 (SCKRL-913)', () => {
  it.each([
    ['malformed', '{not json', 'Invalid JSON body.'],
    ['empty', '', 'JSON body is required.'],
    ['JSON null', 'null', 'Household name is required.'],
  ])('returns 400 for a %s body without writing', async (_label, body, error) => {
    const response = await PATCH(request(body));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error });
    expect(mocks.profile.updateHousehold).not.toHaveBeenCalled();
  });
});

describe('PATCH /household applies the name after an F3 orphan repair', () => {
  const repaired = { id: 'h1', name: 'Old name', role: 'owner' };

  it('renames a repaired owned household to the requested name', async () => {
    mocks.profile.getHousehold.mockResolvedValue(null);
    mocks.profile.ensureHousehold.mockResolvedValue(repaired);
    mocks.profile.updateHousehold.mockResolvedValue({ ...repaired, name: 'Kitchen' });

    const response = await PATCH(request(JSON.stringify({ name: 'Kitchen' })));

    expect(response.status).toBe(200);
    expect(mocks.profile.updateHousehold).toHaveBeenCalledWith(expect.anything(), {
      name: 'Kitchen',
    });
    await expect(response.json()).resolves.toMatchObject({ household: { name: 'Kitchen' } });
  });

  it('does not rename when the user only joined another household', async () => {
    mocks.profile.getHousehold.mockResolvedValue(null);
    mocks.profile.ensureHousehold.mockResolvedValue({ ...repaired, role: 'member' });

    const response = await PATCH(request(JSON.stringify({ name: 'Kitchen' })));

    expect(response.status).toBe(200);
    expect(mocks.profile.updateHousehold).not.toHaveBeenCalled();
  });

  it('skips the extra update when the name already matches', async () => {
    mocks.profile.getHousehold.mockResolvedValue(null);
    mocks.profile.ensureHousehold.mockResolvedValue({ ...repaired, name: 'Kitchen' });

    await PATCH(request(JSON.stringify({ name: ' Kitchen ' })));

    expect(mocks.profile.updateHousehold).not.toHaveBeenCalled();
  });
});
