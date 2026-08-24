//Verify Customer Search by Global Search using KDNR
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search by Global Search using KDNR', () => {
   test.beforeEach('Login', async ({ loginPage,homePage }) => {
        await test.step('Navigate to dashbaord page', async () => {
            await homePage.navigateToDashboard();
        });
    });
    test('Navigate to Customer Data', async({ homePage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
    });
    test('Go to All Customer', async ({ homePage, searchPage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
    });
    test('Click on Global Search', async({ homePage, searchPage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
        await searchPage.globalSearchClick();
    });
    test('Search by KDNR', async({ homePage, searchPage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
        await searchPage.globalSearchClick();
        await searchPage.enterInGlobalSearchField(searchData.kdnr);
    });
    test('Verify Search results by using KDNR', async({ homePage, searchPage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.globalSearchClick();
        await searchPage.enterInGlobalSearchField(searchData.kdnr);
        await searchPage.clickAlleKunden();
        await searchPage.verifySearchResultsByKDNR(searchData.kdnr);

    });

});
