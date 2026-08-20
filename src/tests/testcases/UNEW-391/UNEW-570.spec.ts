//Verify Customer Search by Global Search using VSNR
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search by Global Search using VSNR', () => {

    test.beforeEach('Navigate to All Customer view', async ({ homePage, searchPage }) => {
        await test.step('Navigate to dashboard page', async () => {
            await homePage.navigateToDashboard();
        });

        await test.step('Open Customer Data view', async () => {
            await homePage.clickDropDown();
            await homePage.clickCustomerDataView();
        });

        
    });

    test('should search customer via Global Search by VSNR and return matching results', async ({ searchPage }) => {

        await test.step('Open Global Search', async () => {
            await searchPage.globalSearchClick();
        });

        await test.step(`Search using VSNR: ${searchData.vsnr}`, async () => {
            await searchPage.enterInGlobalSearchField(searchData.vsnr);
        });

        await test.step('Open All Customer (Alle Kunden)', async () => {
            await searchPage.clickAlleKunden();
        });

        await test.step('Verify search results match the searched VSNR', async () => {
            await searchPage.verifySearchResultByVSNR(searchData.vsnrSearchName);
        });
    });

});