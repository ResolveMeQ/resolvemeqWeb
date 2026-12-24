/**
 * www.resolvemeq.net -> resolvemeq.net (301), keeping path and query, as Netlify did.
 * Deployed separately: npx wrangler deploy -c wrangler.www.jsonc
 */
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.hostname = "resolvemeq.net";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  },
};
