const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.fundix.pro',
    viewportWidth: 1280,
    viewportHeight: 800,
    supportFile: false,
  },
})