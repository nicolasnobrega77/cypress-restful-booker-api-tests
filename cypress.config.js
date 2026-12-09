const { defineConfig } = require('cypress')

module.exports = defineConfig({
  allowCypressEnv: false,
  e2e: {
    baseUrl: 'https://restful-booker.herokuapp.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
  },
  defaultCommandTimeout: 10000,
  responseTimeout: 20000,
  retries: {
    runMode: 1,
    openMode: 0,
  },
  video: false,
  screenshotOnRunFailure: true,
})
