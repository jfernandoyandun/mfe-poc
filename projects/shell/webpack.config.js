const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'shell',
  remotes: {
    products: 'products@http://localhost:4201/remoteEntry.js',
    cart: 'cart@http://localhost:4202/remoteEntry.js',
  },
  shared: {
    '@angular/core':   { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/common': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/router': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    'rxjs':            { singleton: true, strictVersion: false, requiredVersion: 'auto' }
  },
});
