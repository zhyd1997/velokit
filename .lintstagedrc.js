module.exports = {
  "**/*.ts?(x)": (filenames) =>
    filenames
      .filter(
        (file) =>
          !file.includes("/generated/") &&
          !file.includes("/migrations/snapshots/"),
      )
      .map((file) => `oxfmt '${file}'`),
};
