// The site's public address. Netlify sets URL (the primary domain, including a custom
// domain if one is configured) for every build; locally we fall back to the dev server.
export const siteUrl = (process.env.URL ?? "http://localhost:3000").replace(/\/$/, "");
