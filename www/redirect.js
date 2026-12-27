/** Sends www.andjelkadzida.dev to the same page on andjelkadzida.dev, permanently. */
export default {
  fetch(request) {
    const { pathname, search } = new URL(request.url);
    return Response.redirect(`https://andjelkadzida.dev${pathname}${search}`, 301);
  },
};
