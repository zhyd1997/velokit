module.exports = {
  "**/*.ts?(x)": (filenames) => filenames.map((file) => `oxfmt '${file}'`),
};
