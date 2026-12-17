// Old /demo/<report> and refreshed /demo/reports/<report> links arrive via Pages' 404.
(() => {
  const base = '/docs/demo/';
  if (!location.pathname.startsWith(base)) return;
  const subpath = location.pathname.slice(base.length);
  const fromQuery = new URLSearchParams(location.search).get('route');
  const requested = subpath === '' || subpath === 'index.html'
    ? fromQuery
    : '/' + subpath + location.search + location.hash;
  if (!requested) return;
  const route = requested.replace(/^\/reports\//, '/');
  if (/^\/[a-z0-9-]+\/?(?:[?#].*)?$/.test(route)) {
    location.replace(base + 'reports/?route=' + encodeURIComponent(route));
  }
})();
