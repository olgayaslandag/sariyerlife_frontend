import next from "eslint-config-next";

export default [
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    ignores: [".next/**", "node_modules/**", "out/**", "build/**"],
  },
  ...toArray(next),
];

function toArray(cfg) {
  if (Array.isArray(cfg)) return cfg;
  if (cfg && Array.isArray(cfg.default)) return cfg.default;
  return [cfg];
}