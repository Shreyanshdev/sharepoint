/*
 * PostCSS config consumed by the Tailwind CLI during precompile (scripts/build-css.mjs).
 * Tailwind itself is applied by the CLI; here we add autoprefixer around it.
 * (The precompile approach sidesteps SPFx's sp-css-loader, which can't process @tailwind — see doc 03.)
 */
module.exports = {
  plugins: {
    autoprefixer: {},
  },
};
