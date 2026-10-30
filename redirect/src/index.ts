export default {
  fetch(request: Request): Response {
    const { hostname, pathname, search } = new URL(request.url);
    const path = hostname.endsWith('kurogan.sk') ? '/sk' + pathname : pathname;
    return Response.redirect('https://kurogan.com' + path + search, 301);
  },
};
