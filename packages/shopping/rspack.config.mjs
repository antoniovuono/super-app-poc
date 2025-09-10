import * as Repack from '@callstack/repack';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STANDALONE = Boolean(process.env.STANDALONE);

/**
 * Rspack configuration enhanced with Re.Pack defaults for React Native.
 *
 * Learn about Rspack configuration: https://rspack.dev/config/
 * Learn about Re.Pack configuration: https://re-pack.dev/docs/guides/configuration
 */

export default Repack.defineRspackConfig({
  context: __dirname,
  entry: './index.js',
  resolve: {
    ...Repack.getResolveOptions(),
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
      name: 'shopping',
      filename: 'shopping.container.js.bundle',
      dts: false,
      exposes: STANDALONE
        ? undefined
        : { './ShoppingStack': './src/navigation/shopping.stack.routes.tsx' },
      shared: {
        react: {
          name: 'react',
          version: '19.1.0',
          eager: STANDALONE,
          singleton: true,
        },
        'react-native': {
          name: 'react-native',
          version: '0.81.1',
          eager: STANDALONE,
          singleton: true,
        },
        'react-native-safe-area-context': {
          name: 'react-native-safe-area-context',
          version: '^5.5.2',
          eager: STANDALONE,
          singleton: true,
        },
        '@react-navigation/native': {
          name: '@react-navigation/native',
          version: '^7.1.17',
          eager: STANDALONE,
          singleton: true,
        },
        '@react-navigation/stack': {
          name: '@react-navigation/stack',
          version: '^7.4.8',
          eager: STANDALONE,
          singleton: true,
        },
      },
    }),
  ],
});
