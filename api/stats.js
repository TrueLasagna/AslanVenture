// Public visitor counts for the sites on the home page.
// Reads Vercel Web Analytics with the server-side VERCEL_TOKEN env var;
// the token never reaches the browser, only the numbers do.

const TEAM = "team_05viOv7rBIJHhHIspsdWsjJm"; // Emins Projects

const SITES = {
  essaybank: { project: "essaybank", team: TEAM },
  // Update project/team once we know where Terrarum lives on Vercel.
  terrarum: { project: "terrarum", team: TEAM },
};

const DAYS = 30;

async function count(site, token) {
  const until = new Date();
  const since = new Date(until.getTime() - DAYS * 864e5);
  const qs = new URLSearchParams({
    projectId: site.project,
    since: since.toISOString(),
    until: until.toISOString(),
  });
  if (site.team) qs.set("teamId", site.team);

  const res = await fetch(
    "https://api.vercel.com/v1/query/web-analytics/visits/count?" + qs,
    { headers: { Authorization: "Bearer " + token } }
  );
  if (!res.ok) return null;
  const body = await res.json();
  const d = body && body.data;
  if (!d || typeof d.visitors !== "number") return null;
  return { visitors: d.visitors, pageviews: d.pageviews };
}

module.exports = async function handler(req, res) {
  const token = process.env.VERCEL_TOKEN;
  const out = { days: DAYS, sites: {} };

  if (token) {
    const keys = Object.keys(SITES);
    const results = await Promise.all(
      keys.map((k) => count(SITES[k], token).catch(() => null))
    );
    keys.forEach((k, i) => { out.sites[k] = results[i]; });
  }

  // Cache at Vercel's edge for an hour so visitors don't hit the API.
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).json(out);
};
