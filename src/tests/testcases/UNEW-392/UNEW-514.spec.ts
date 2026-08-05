
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Global Search by First Name', () => {
    test.beforeEach('Login', async ({ loginPage }) => {
        await loginPage.navigateTo('');
        await loginPage.login();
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
    test('Search by First Name', async({ homePage, searchPage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
        await searchPage.globalSearchClick();
        await searchPage.enterInGlobalSearchField(searchData.firstName);
    });
    test('Verify Search results by First Name', async({ homePage, searchPage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
        await searchPage.globalSearchClick();
        await searchPage.enterInGlobalSearchField(searchData.firstName);
        await searchPage.verifySearchResultsByFirstName(searchData.firstName);
    });

});