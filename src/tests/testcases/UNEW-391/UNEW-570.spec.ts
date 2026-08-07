//Verify Customer Search by Global Search using VSNR
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search by Global Search using VSNR', () => {
    test.beforeEach('Login', async ({ loginPage }) => {
        await loginPage.navigateTo('');
        await loginPage.login();
    });
    // test('Navigate to Customer Data', async({ homePage }) => {
    //     await homePage.clickDropDown();
    //     await homePage.clickCustomerDataView();
    // });
    // test('Go to All Customer', async ({ homePage, searchPage }) => {
    //     await homePage.clickDropDown();
    //     await homePage.clickCustomerDataView();
    //     await searchPage.clickAlleKunden();
    // });
    // test('Click on Global Search', async({ homePage, searchPage }) => {
    //     await homePage.clickDropDown();
    //     await homePage.clickCustomerDataView();
    //     await searchPage.clickAlleKunden();
    //     await searchPage.globalSearchClick();
    // });
    // test('Search by VSNR', async({ homePage, searchPage }) => {
    //     await homePage.clickDropDown();
    //     await homePage.clickCustomerDataView();
    //     await searchPage.clickAlleKunden();
    //     await searchPage.globalSearchClick();
    //     await searchPage.enterInGlobalSearchField(searchData.vsnr);
    // });
    test('Verify Search results by Using VSNR', async({ homePage, searchPage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.globalSearchClick();
        await searchPage.enterInGlobalSearchField(searchData.vsnr);
        await searchPage.verifySearchResultByVSNR(searchData.vsnr);
    });

});