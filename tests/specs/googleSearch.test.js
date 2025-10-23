const { expect } = require('chai');
const { createDriver, quitDriver } = require('../utils/driver');
const GoogleHomePage = require('../pages/googleHomePage');
const GoogleResultsPage = require('../pages/googleResultsPage');

describe('Google Search (Selenium + JS)', function () {
  this.timeout(20000);
  let driver;

  before(async () => {
    driver = await createDriver();
  });

  after(async () => {
    await quitDriver();
  });

  it('should search "Selenium WebDriver JavaScript" and title contains "Selenium"', async () => {
    const home = new GoogleHomePage(driver);
    await home.open();
    await home.search('Selenium WebDriver JavaScript');

    const results = new GoogleResultsPage(driver);
    const ok = await results.isTitleContains('Selenium');
    const title = await results.getTitle();

    expect(ok, `Title was: ${title}`).to.be.true;
  });
});
