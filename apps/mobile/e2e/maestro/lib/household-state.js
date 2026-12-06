/* global json, http, output, PROBE_URL */
// QA F4: reads the fixture user's household rows from the runner's loopback probe.
// Sets output.households, output.memberships and output.ownedWithMembership.
var state = json(http.get(PROBE_URL + '/household-state').body);
output.households = state.households;
output.memberships = state.memberships;
output.ownedWithMembership = state.ownedWithMembership;
