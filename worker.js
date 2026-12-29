export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "https:") return env.ASSETS.fetch(request);
    url.protocol = "https:";
    return Response.redirect(url.href, 301);
  },
};
