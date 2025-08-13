// Example: SPA route change and direct call rule for Adobe Launch

// Simulate a router listener in SPA framework
function onRouteChange(route, product) {
  // Update data layer
  window.digitalData = window.digitalData || {};
  window.digitalData.page = {
    name: route.pageName,
    category: { primaryCategory: route.section, subCategory: route.subsection }
  };
  window.digitalData.product = {
    sku: product?.sku,
    name: product?.name,
    price: product?.price
  };

  // Trigger Launch Direct Call Rule
  if (window._satellite && typeof window._satellite.track === 'function') {
    window._satellite.track('spaRouteChange', {
      pageName: route.pageName,
      section: route.section,
      sku: product?.sku,
      price: product?.price
    });
  }
}

// Example usage:
onRouteChange(
  { pageName: 'products:details:nordic-boots', section: 'products', subsection: 'footwear' },
  { sku: 'BOOT-00981', name: 'Nordic Boots', price: 129.99 }
);