// tests/utils/driver.js
const { Builder } = require('selenium-webdriver');
require('chromedriver');

let driver;

async function createDriver() {
  driver = await new Builder().forBrowser('chrome').build();
  return driver;
}

async function quitDriver() {
  if (driver) {
    await driver.quit();
  }
}

module.exports = { createDriver, quitDriver };
