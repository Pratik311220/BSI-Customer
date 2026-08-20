import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Global Search by First Name', () => {

    test.beforeEach('Navigate to All Customer view', async ({ homePage, searchPage }) => {
        await test.step('Navigate to dashboard page', async () => {
            await homePage.navigateToDashboard();
        });

        await test.step('Open Customer Data view', async () => {
            await homePage.clickDropDown();
            await homePage.clickCustomerDataView();
        });

        await test.step('Open All Customer (Alle Kunden)', async () => {
            await searchPage.clickAlleKunden();
        });
    });

    test('should search customer via Global Search by First Name and return matching results', async ({ searchPage }) => {

        await test.step('Open Global Search', async () => {
            await searchPage.globalSearchClick();
        });

        await test.step(`Search using First Name: ${searchData.firstName}`, async () => {
            await searchPage.enterInGlobalSearchField(searchData.firstName);
        });

        await test.step('Verify search results match the searched First Name', async () => {
            await searchPage.verifySearchResultsByFirstName(searchData.firstName);
        });
    });

});