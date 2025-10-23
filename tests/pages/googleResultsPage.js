// test/pages/googleResultsPage.js
const { until } = require('selenium-webdriver');

class GoogleResultsPage {
  constructor(driver) {
    this.driver = driver;
  }

  // Chờ title chứa chữ
  async isTitleContains(text, timeout = 10000) {
    try {
      return await this.driver.wait(until.titleContains(text), timeout);
    } catch (err) {
      return false;
    }
  }

  // Lấy title
  async getTitle() {
    return await this.driver.getTitle();
  }
}

module.exports = GoogleResultsPage;
