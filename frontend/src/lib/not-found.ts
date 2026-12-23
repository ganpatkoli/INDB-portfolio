/**
 * Call from a route `loader` when the requested item does not exist.
 * The router shows the 404 page (see `pages/route-error.tsx`).
 */
export function notFound(): never {
  throw new Response("Not Found", { status: 404 });
}
