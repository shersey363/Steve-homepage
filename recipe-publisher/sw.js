self.addEventListener("install", event => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method === "POST" && url.pathname.endsWith("/share")) {
    event.respondWith((async () => {
      const form = await event.request.formData();
      const target = new URL("./", self.registration.scope);
      for (const key of ["sharedTitle", "sharedText", "sharedUrl"]) {
        const value = form.get(key);
        if (typeof value === "string" && value) target.searchParams.set(key, value);
      }
      return Response.redirect(target.toString(), 303);
    })());
  }
});