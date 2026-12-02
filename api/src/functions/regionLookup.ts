import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

// Postcode ranges for each region (same made-up data as docs/sample-data/regions.csv).
// In a real system this would come from Dataverse or an address service.
const regions = [
  { name: "Sydney Metro", from: 2000, to: 2249 },
  { name: "Hunter and Central Coast", from: 2250, to: 2339 },
  { name: "North Coast", from: 2340, to: 2499 },
  { name: "South and West", from: 2500, to: 2999 },
];

export async function regionLookup(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  const postcode = (request.query.get("postcode") ?? "").trim();

  // Validate the input before using it.
  if (!/^\d{4}$/.test(postcode)) {
    return { status: 400, jsonBody: { error: "postcode must be 4 digits" } };
  }

  const value = Number(postcode);
  const match = regions.find((r) => value >= r.from && value <= r.to);

  if (!match) {
    return { status: 404, jsonBody: { postcode, error: "No region for this postcode" } };
  }

  context.log(`Postcode ${postcode} -> ${match.name}`);
  return { status: 200, jsonBody: { postcode, region: match.name } };
}

app.http("regionLookup", {
  methods: ["GET"],
  authLevel: "function",
  route: "region",
  handler: regionLookup,
});
