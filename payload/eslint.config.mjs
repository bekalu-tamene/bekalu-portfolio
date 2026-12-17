import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescriptConfig from "eslint-config-next/typescript";

// eslint-config-next >= 16 ships native ESLint flat-config arrays,
// so no FlatCompat bridging (and no @eslint/eslintrc dependency) is needed.
// "next/typescript" is included inside coreWebVitals in this version; we
// still list it explicitly for clarity and stable behavior if the preset
// contents change in future pinned upgrades.
const eslintConfig = [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "backups/**",
    ],
  },
  ...coreWebVitals,
  ...typescriptConfig,
];

export default eslintConfig;
