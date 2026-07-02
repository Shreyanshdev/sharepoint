/* Per-bundle Tailwind config for the chrome extension — extends shared preset (doc 03 §2.2). */
module.exports = {
  presets: [require('../../../config/tailwind.preset')],
  content: ['./src/extensions/khChrome/**/*.{ts,tsx}', './src/shared/**/*.{ts,tsx}'],
};
