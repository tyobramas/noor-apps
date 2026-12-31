// Canonical URLs always use the public host, including in preview builds.
const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.noor-app.my.id/");
if (!site.pathname.endsWith("/")) site.pathname += "/";

export const siteUrl = (path = "") => new URL(path, site).href;
