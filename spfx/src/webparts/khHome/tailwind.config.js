/* Per-bundle Tailwind config — extends the shared preset, scans this bundle + shared (doc 03 §2.2). */
module.exports = {
  presets: [require('../../../config/tailwind.preset')],
  content: ['./src/webparts/khHome/**/*.{ts,tsx}', './src/shared/**/*.{ts,tsx}'],
};
