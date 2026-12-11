// Canonical host is www.302.digital: the apex redirects there, everything
// else is served from the static files in public/.
const CANONICAL = "www.302.digital";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (env.REDIRECT_APEX === "true" && url.hostname === "302.digital") {
      url.hostname = CANONICAL;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
