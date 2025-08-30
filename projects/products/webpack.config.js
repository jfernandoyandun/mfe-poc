const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'products',
  filename: 'remoteEntry.js',
  exposes: {
    './ProductsRoutes': './projects/products/src/app/remote-entry/products.routes.ts',
  },
  shared: {
    '@angular/core':   { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/common': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/router': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    'rxjs':            { singleton: true, strictVersion: false, requiredVersion: 'auto' }
  },
});
