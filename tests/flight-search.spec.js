
const { test, expect } = require('@playwright/test');
const { FlightSearchPage } = require('../pages/FlightSearchPage');

test('PHPTRAVELS login page should open successfully', async ({ page }) => {
  const flightPage = new FlightSearchPage(page);

  await flightPage.open('https://phptravels.net/login');

  await expect(page).toHaveURL(/phptravels\.net\/login/);
});
