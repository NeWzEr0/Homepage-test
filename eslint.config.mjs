import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import daStyle from 'eslint-config-dicodingacademy';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

export default [
  daStyle,
  ...compat.config({
    env: {
      browser: true,
      es2022: true,
      jest: true,
    },
    parserOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: {
        jsx: true,
      },
    },
    rules: {
      camelcase: ['error', { allow: ['v7_startTransition', 'v7_relativeSplatPath'] }],
      'linebreak-style': 'off',
    },
  }),
];
