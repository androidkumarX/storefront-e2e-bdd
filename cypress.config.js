const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    // v4 is a pinned Toolshop release: stable selectors, and it never
    // receives the rotating bug-hunt builds the bare domain serves
    baseUrl: "https://v4.practicesoftwaretesting.com",
    specPattern: "cypress/e2e/features/**/*.feature",
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 12000,
    pageLoadTimeout: 90000,
    video: false,
    retries: { runMode: 2, openMode: 0 },
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({ plugins: [createEsbuildPlugin(config)] })
      );
      return config;
    },
  },
});
