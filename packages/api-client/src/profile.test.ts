import { describe, expect, it, vi } from 'vitest';

import {
  createSackerlProfileClient,
  defaultHouseholdCalendarTimeZone,
  isIanaTimeZone,
  resolveDeviceLocale,
  type ApiRequestError,
  type AuthenticatedUserContext,
} from './profile';

const config = {
  anonKey: 'public-key',
  url: 'https://sackerl.supabase.co',
};

const context = {
  accessToken: 'access-token',
  user: {
    email: 'test@sackerl.com',
    id: 'user-123',
  },
} satisfies AuthenticatedUserContext;

function requireString(value: unknown): string {
  if (typeof value !== 'string') {
    throw new Error('Expected a string value.');
  }

  return value;
}

function requestBody(call: readonly unknown[] | undefined): Record<string, unknown> {
  return JSON.parse(requireString((call?.[1] as RequestInit | undefined)?.body)) as Record<
    string,
    unknown
  >;
}

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json' },
    status: 200,
    ...init,
  });
}

describe('device locale resolution', () => {
  it('uses the device language code', () => {
    expect(resolveDeviceLocale('de-AT')).toBe('de');
    expect(resolveDeviceLocale(['fr-CH', 'de-AT'])).toBe('fr');
  });

  it('falls back to German when no valid device locale is available', () => {
    expect(resolveDeviceLocale(undefined)).toBe('de');
    expect(resolveDeviceLocale('')).toBe('de');
    expect(resolveDeviceLocale('invalid')).toBe('de');
  });
});

describe('profile API client', () => {
  it('fetches the current user profile with auth headers', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      jsonResponse([
        {
          created_at: '2026-05-24T20:00:00Z',
          email: 'test@sackerl.com',
          id: 'user-123',
          locale: 'de',
        },
      ]),
    );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.getMe(context)).resolves.toEqual({
      createdAt: '2026-05-24T20:00:00Z',
      email: 'test@sackerl.com',
      id: 'user-123',
      locale: 'de',
    });

    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      'https://sackerl.supabase.co/rest/v1/users?id=eq.user-123&limit=1&select=id%2Cemail%2Clocale%2Ccreated_at',
    );
    expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('GET');
    expect(fetchMock.mock.calls[0]?.[1]?.headers).toMatchObject({
      Authorization: 'Bearer access-token',
      apikey: 'public-key',
    });
  });

  it('creates a profile with the resolved device locale when missing', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse([]))
      .mockResolvedValueOnce(
        jsonResponse([
          {
            created_at: '2026-05-24T20:00:00Z',
            email: 'test@sackerl.com',
            id: 'user-123',
            locale: 'it',
          },
        ]),
      );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.ensureMe(context, { deviceLocale: 'it-IT' })).resolves.toMatchObject({
      locale: 'it',
    });

    expect(fetchMock.mock.calls.at(-1)?.[0]).toBe(
      'https://sackerl.supabase.co/rest/v1/users?on_conflict=id&select=id%2Cemail%2Clocale%2Ccreated_at',
    );
    expect(fetchMock.mock.calls.at(-1)?.[1]?.body).toBe(
      JSON.stringify({ email: 'test@sackerl.com', id: 'user-123', locale: 'it' }),
    );
    expect(fetchMock.mock.calls.at(-1)?.[1]?.headers).toMatchObject({
      Prefer: 'resolution=merge-duplicates,return=representation',
    });
    expect(fetchMock.mock.calls.at(-1)?.[1]?.method).toBe('POST');
  });

  it('does not report an owned household without membership as usable (F3)', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(jsonResponse([]));
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.getHousehold(context)).resolves.toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      'https://sackerl.supabase.co/rest/v1/household_members?limit=1&order=household_id.asc&select=household_id%2Cuser_id%2Crole&user_id=eq.user-123',
    );
  });

  it('returns an owned household through the owner membership', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse([{ household_id: 'household-123', role: 'owner', user_id: 'user-123' }]),
      )
      .mockResolvedValueOnce(
        jsonResponse([
          {
            calendar_time_zone: 'Europe/Vienna',
            created_at: '2026-05-24T20:01:00Z',
            id: 'household-123',
            name: 'Kitchen',
            owner_id: 'user-123',
            zones: ['fridge', 'pantry'],
          },
        ]),
      );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.getHousehold(context)).resolves.toMatchObject({
      id: 'household-123',
      ownerId: 'user-123',
      role: 'owner',
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('fetches a member household with a deterministic fallback and derives role from the owner', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse([
          {
            household_id: 'household-member',
            role: 'owner',
            user_id: 'user-123',
          },
        ]),
      )
      .mockResolvedValueOnce(
        jsonResponse([
          {
            calendar_time_zone: 'Europe/London',
            created_at: '2026-05-24T20:01:00Z',
            id: 'household-member',
            name: 'Shared kitchen',
            owner_id: 'owner-456',
            zones: ['fridge'],
          },
        ]),
      );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.getHousehold(context)).resolves.toEqual({
      calendarTimeZone: 'Europe/London',
      createdAt: '2026-05-24T20:01:00Z',
      id: 'household-member',
      name: 'Shared kitchen',
      ownerId: 'owner-456',
      role: 'member',
      zones: ['fridge'],
    });

    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      'https://sackerl.supabase.co/rest/v1/household_members?limit=1&order=household_id.asc&select=household_id%2Cuser_id%2Crole&user_id=eq.user-123',
    );
    expect(fetchMock.mock.calls[1]?.[0]).toBe(
      'https://sackerl.supabase.co/rest/v1/households?id=eq.household-member&limit=1&select=id%2Cowner_id%2Cname%2Czones%2Ccalendar_time_zone%2Ccreated_at',
    );
  });

  it('returns null when the caller owns no household and has no membership', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(jsonResponse([]));
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.getHousehold(context)).resolves.toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('ensures the household through one atomic RPC call (F3)', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
      jsonResponse({
        created_at: '2026-05-24T20:01:00Z',
        id: 'household-123',
        name: 'Kitchen',
        owner_id: 'user-123',
        zones: ['fridge', 'pantry', 'basement', 'freezer'],
      }),
    );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.ensureHousehold(context, { name: ' Kitchen ' })).resolves.toEqual({
      calendarTimeZone: 'Europe/Vienna',
      createdAt: '2026-05-24T20:01:00Z',
      id: 'household-123',
      name: 'Kitchen',
      ownerId: 'user-123',
      role: 'owner',
      zones: ['fridge', 'pantry', 'basement', 'freezer'],
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const url = new URL(requireString(fetchMock.mock.calls[0]?.[0]));
    expect(url.pathname).toBe('/rest/v1/rpc/ensure_household');
    expect(url.searchParams.get('select')).toBe(
      'id,owner_id,name,zones,calendar_time_zone,created_at',
    );
    expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('POST');
    expect(requestBody(fetchMock.mock.calls[0])).toEqual({ p_name: 'Kitchen' });
  });

  it('sends a null name so the RPC applies its default', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
      jsonResponse([
        {
          created_at: '2026-05-24T20:01:00Z',
          id: 'household-123',
          name: 'My household',
          owner_id: 'user-123',
        },
      ]),
    );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.ensureHousehold(context, { name: '   ' })).resolves.toMatchObject({
      name: 'My household',
    });
    expect(requestBody(fetchMock.mock.calls[0])).toEqual({ p_name: null });
  });

  it('maps a member household returned by the RPC to the member role', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
      jsonResponse({
        created_at: '2026-05-24T20:01:00Z',
        id: 'household-member',
        name: 'Shared kitchen',
        owner_id: 'owner-456',
        zones: ['fridge'],
      }),
    );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.ensureHousehold(context, { name: 'Kitchen' })).resolves.toMatchObject({
      id: 'household-member',
      ownerId: 'owner-456',
      role: 'member',
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('propagates coded RPC errors with their status', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({ code: 'PT401', message: 'Authentication required.' }, { status: 401 }),
      );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.ensureHousehold(context)).rejects.toMatchObject({
      message: 'Authentication required.',
      status: 401,
    } satisfies Partial<ApiRequestError>);
  });

  it('updates household zones with normalized non-empty values', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      jsonResponse([
        {
          created_at: '2026-05-24T20:01:00Z',
          id: 'household-123',
          name: 'Kitchen',
          owner_id: 'user-123',
          zones: ['fridge', 'pantry', 'cabinet'],
        },
      ]),
    );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(
      client.updateHouseholdZones(context, {
        zones: ['Fridge', ' pantry ', 'fridge', 'Cabinet', 'bad value'],
      }),
    ).resolves.toMatchObject({
      zones: ['fridge', 'pantry', 'cabinet'],
    });

    expect(fetchMock).toHaveBeenCalledWith(
      'https://sackerl.supabase.co/rest/v1/households?owner_id=eq.user-123&select=id%2Cowner_id%2Cname%2Czones%2Ccalendar_time_zone%2Ccreated_at',
      expect.objectContaining({
        body: JSON.stringify({ zones: ['fridge', 'pantry', 'cabinet'] }),
        method: 'PATCH',
      }),
    );
  });

  it('rejects empty household zones', async () => {
    const fetchMock = vi.fn<typeof fetch>();
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.updateHouseholdZones(context, { zones: [] })).rejects.toMatchObject({
      message: 'At least one storage zone is required.',
      status: 400,
    } satisfies Partial<ApiRequestError>);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('surfaces API errors with status codes', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(jsonResponse({ message: 'not found' }, { status: 404 }));
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.getMe(context)).rejects.toMatchObject({
      message: 'not found',
      status: 404,
    } satisfies Partial<ApiRequestError>);
  });
});

describe('household calendar zone', () => {
  it('reads the household calendar zone from the row', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse([{ household_id: 'household-123', role: 'owner', user_id: 'user-123' }]),
      )
      .mockResolvedValueOnce(
        jsonResponse([
          {
            calendar_time_zone: 'America/Argentina/Buenos_Aires',
            created_at: '2026-05-24T20:01:00Z',
            id: 'household-123',
            name: 'Kitchen',
            owner_id: 'user-123',
            zones: ['fridge'],
          },
        ]),
      );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.getHousehold(context)).resolves.toMatchObject({
      calendarTimeZone: 'America/Argentina/Buenos_Aires',
    });
  });

  it('falls back to the pilot zone for a row that predates the column', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse([{ household_id: 'household-123', role: 'owner', user_id: 'user-123' }]),
      )
      .mockResolvedValueOnce(
        jsonResponse([
          {
            created_at: '2026-05-24T20:01:00Z',
            id: 'household-123',
            name: 'Kitchen',
            owner_id: 'user-123',
            zones: ['fridge'],
          },
        ]),
      );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(client.getHousehold(context)).resolves.toMatchObject({
      calendarTimeZone: defaultHouseholdCalendarTimeZone,
    });
    expect(defaultHouseholdCalendarTimeZone).toBe('Europe/Vienna');
  });

  it('updates the household calendar zone', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
      jsonResponse([
        {
          calendar_time_zone: 'Europe/Berlin',
          created_at: '2026-05-24T20:01:00Z',
          id: 'household-123',
          name: 'Kitchen',
          owner_id: 'user-123',
          zones: ['fridge'],
        },
      ]),
    );
    const client = createSackerlProfileClient(config, { fetch: fetchMock });

    await expect(
      client.updateHouseholdCalendar(context, { calendarTimeZone: '  Europe/Berlin  ' }),
    ).resolves.toMatchObject({ calendarTimeZone: 'Europe/Berlin' });

    expect(requestBody(fetchMock.mock.calls[0])).toEqual({
      calendar_time_zone: 'Europe/Berlin',
    });
  });

  it.each(['', '   ', 'Not/AZone', 'definitely not a zone'])(
    'rejects the invalid calendar zone %j before calling the API',
    async (calendarTimeZone) => {
      const fetchMock = vi.fn<typeof fetch>();
      const client = createSackerlProfileClient(config, { fetch: fetchMock });

      await expect(client.updateHouseholdCalendar(context, { calendarTimeZone })).rejects.toThrow(
        /Calendar time zone/,
      );
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it('recognises real IANA zones only', () => {
    expect(isIanaTimeZone('Europe/Vienna')).toBe(true);
    expect(isIanaTimeZone('UTC')).toBe(true);
    expect(isIanaTimeZone('Not/AZone')).toBe(false);
  });
});
