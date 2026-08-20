//Customer Search using KDNR
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search Using KDNR', () => {

    test.beforeEach('Navigate to All Customer view', async ({ homePage, searchPage }) => {
       await test.step('Navigate to dashbaord page', async () => {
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

    test('should search customer by KDNR and return matching results', async ({ searchPage }) => {

        await test.step(`Search using KDNR: ${searchData.kdnr}`, async () => {
            await searchPage.enterInKDNRSearchField(searchData.kdnr);
            await searchPage.clickdialogSearchButton();
        });

        await test.step('Verify search results match the searched KDNR', async () => {
            await searchPage.verifySearchResultsByKDNR(searchData.kdnr);
        });
    });

});