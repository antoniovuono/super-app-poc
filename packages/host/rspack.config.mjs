import * as Repack from '@callstack/repack';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Rspack configuration enhanced with Re.Pack defaults for React Native.
 *
 * Learn about Rspack configuration: https://rspack.dev/config/
 * Learn about Re.Pack configuration: https://re-pack.dev/docs/guides/configuration
 */

export default Repack.defineRspackConfig(({ mode, platform }) => {
  return {
    mode,
    context: __dirname,
    entry: './index.js',
    resolve: {
      ...Repack.getResolveOptions(),
    },
    output: {
      uniqueName: 'sap-host',
    },
    module: {
      rules: [
        {
          test: /\.[cm]?[jt]sx?$/,
          type: 'javascript/auto',
          use: {
            loader: '@callstack/repack/babel-swc-loader',
            parallel: true,
            options: {},
          },
        },
        ...Repack.getAssetTransformRules(),
      ],
    },
    plugins: [
      new Repack.RepackPlugin(),
      new Repack.plugins.ModuleFederationPluginV2({
        name: 'host',
        dts: false,
        remotes: {
          shopping: `shopping@http://localhost:9002/${platform}/mf-manifest.json`,
        },
        shared: {
          react: {
            name: 'react',
            version: '19.1.0',
            eager: true,
            singleton: true,
          },
          'react-native': {
            name: 'react-native',
            version: '0.81.1',
            eager: true,
            singleton: true,
          },
          'react-native-safe-area-context': {
            name: 'react-native-safe-area-context',
            version: '^5.5.2',
            eager: true,
            singleton: true,
          },
          '@react-navigation/native': {
            name: '@react-navigation/native',
            version: '^7.1.17',
            eager: true,
            singleton: true,
          },
          '@react-navigation/stack': {
            name: '@react-navigation/stack',
            version: '^7.4.8',
            eager: true,
            singleton: true,
          },
        },
      }),
    ],
  };
});
