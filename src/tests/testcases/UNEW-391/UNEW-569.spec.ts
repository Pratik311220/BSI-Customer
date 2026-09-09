// Verify Customer Search by Global Search using KDNR
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search by Global Search using KDNR', () => {
    test.beforeEach('Login and navigate to dashboard', async ({ loginPage, homePage }) => {
        await test.step('Navigate to dashboard page', async () => {
            await homePage.navigateToDashboard();
        });
    });

    test('Search customer by KDNR via Global Search', async ({ homePage, searchPage }) => {
        await test.step('Navigate to Customer Data view', async () => {
            await homePage.clickDropDown();
            await homePage.clickCustomerDataView();
        });

        await test.step('Open Global Search', async () => {
            await searchPage.globalSearchClick();
        });

        await test.step('Search by KDNR', async () => {
            await searchPage.enterInGlobalSearchField(searchData.kdnr);
        });

        await test.step('Go to All Customers', async () => {
            await searchPage.clickAlleKunden();
        });

        await test.step('Verify search results', async () => {
            await searchPage.verifySearchResultsByKDNR(searchData.kdnr);
        });
    });
});