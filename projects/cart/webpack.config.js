const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'cart',
  filename: 'remoteEntry.js',
  exposes: {
    './CartRoutes': './projects/cart/src/app/remote-entry/cart.routes.ts',
  },
  shared: {
    '@angular/core':   { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/common': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/router': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    'rxjs':            { singleton: true, strictVersion: false, requiredVersion: 'auto' }
  },
});
