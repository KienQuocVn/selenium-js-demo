// test/pages/googleHomePage.js
const { By, until } = require('selenium-webdriver');

class GoogleHomePage {
  /**
   * @param {import('selenium-webdriver').WebDriver} driver
   */
  constructor(driver) {
    this.driver = driver;
    this.url = 'https://www.google.com/';
    this.searchBox = By.name('q');
  }

  async open() {
    await this.driver.get(this.url);
    // chờ search box xuất hiện
    await this.driver.wait(until.elementLocated(this.searchBox), 10000);
  }

  async enterSearch(keyword) {
    const el = await this.driver.findElement(this.searchBox);
    await el.clear();
    await el.sendKeys(keyword);
  }

  async submitSearch() {
    const el = await this.driver.findElement(this.searchBox);
    await el.submit(); // hoặc sendKeys(Key.ENTER)
  }

  async search(keyword) {
    await this.enterSearch(keyword);
    await this.submitSearch();
  }
}

module.exports = GoogleHomePage;
