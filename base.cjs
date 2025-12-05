module.exports = {
  root: true,
  env: {
    es2021: true,
    node: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.base.json',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'simple-import-sort', 'import'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
    'plugin:import/recommended',
    'plugin:import/typescript',
    'plugin:prettier/recommended',
  ],
  settings: {
    'import/resolver': {
      typescript: {
        project: ['./tsconfig.base.json', './apps/mobile/tsconfig.json', './apps/api/tsconfig.json'],
      },
    },
  },
  rules: {
    'simple-import-sort/imports': [
      'error',
      {
        groups: [
          ['^react$', '^react-native$', '^expo(?:$|/)', '^expo-'],
          ['^@?\w'],
          ['^@/.*', '^@app/.*', '^@api/.*', '^@mobile/.*'],
          ['^\.\.(?!/?$)', '^\.\./?$'],
          ['^\./(?=.*/)(?!/?$)', '^\.(?!/?$)', '^\./?$'],
          ['^.+\.?(css|scss|sass|less|styl|svg|png|jpg|jpeg|gif|webp|json)$'],
        ],
      },
    ],
    'simple-import-sort/exports': 'error',
    'import/order': 'off',
    'import/no-unresolved': 'off',
    'import/no-extraneous-dependencies': [
      'error',
      {
        devDependencies: [
          '**/tests/**',
          '**/?(*.)+(spec|test).[jt]s?(x)',
          '**/vitest.config.[jt]s',
          '**/jest.config.[jt]s',
          '**/.eslintrc.[jt]s',
        ],
      },
    ],
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-floating-promises': 'error',
  },
};
