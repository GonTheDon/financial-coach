module.exports = {
  root: true,
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
  },
  extends: ["next/core-web-vitals", "eslint:recommended", "plugin:import/recommended", "prettier"],
  plugins: ["unused-imports"],
  rules: {
    "unused-imports/no-unused-imports": "error",
    "import/order": ["error", { "alphabetize": { "order": "asc", "caseInsensitive": true } }],
  },
};
