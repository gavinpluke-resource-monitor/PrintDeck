const GONE_EXACT = new Set([
  "/make-coloring-wildlife-portrait",
  "/make-nonogram-picross",
  "/make-coloring-geometric-mandala",
]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname;

  if (GONE_EXACT.has(path) || /^\/downloads\/[^/]+\.pdf$/i.test(path)) {
    return new Response("Gone", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }

  return context.next();
}
