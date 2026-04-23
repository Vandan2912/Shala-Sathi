const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

const rnAuthFile = path.resolve(
  __dirname,
  'node_modules/firebase/node_modules/@firebase/auth/dist/rn/index.js'
);

// The firebase web SDK has two copies of @firebase/app and @firebase/component
// in the bundle (ESM from firebase/app and CJS from the RN auth bundle).
// They have separate _apps/_components maps so registerAuth and initializeAuth
// talk to different registries → "Component auth has not been registered yet".
// Force everything to the ESM copy (same one firebase/app uses) so all
// Firebase internals share one component container.
const firebaseAppESM = path.resolve(
  __dirname,
  'node_modules/@firebase/app/dist/esm/index.esm2017.js'
);
const firebaseComponentESM = path.resolve(
  __dirname,
  'node_modules/@firebase/component/dist/esm/index.esm2017.js'
);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === '@firebase/auth' || moduleName.startsWith('@firebase/auth/')) {
    return { filePath: rnAuthFile, type: 'sourceFile' };
  }
  if (moduleName === '@firebase/app' || moduleName.startsWith('@firebase/app/')) {
    return { filePath: firebaseAppESM, type: 'sourceFile' };
  }
  if (moduleName === '@firebase/component' || moduleName.startsWith('@firebase/component/')) {
    return { filePath: firebaseComponentESM, type: 'sourceFile' };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
