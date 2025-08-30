/** @type {import('stylelint').Config} */
module.exports = {
  extends: ['stylelint-config-standard', 'stylelint-config-recess-order'],
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['theme'],
      },
    ],
    'selector-class-pattern': '^[a-z][a-zA-Z0-9\\-_]+$', // allow kebab and camel case
    'no-empty-source': true,
    'color-no-invalid-hex': true,
    'font-family-no-missing-generic-family-keyword': true,
    'declaration-block-no-duplicate-properties': true,
  },
  ignoreFiles: ['**/node_modules/**', '**/.next/**', '**/dist/**'],
}
