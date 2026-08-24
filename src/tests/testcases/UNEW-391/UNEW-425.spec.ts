//Customer Search using LSNR
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search using LSNR', () => {

    test.beforeEach('Navigate to Versicherungsfälle tab', async ({ homePage, searchPage }) => {
        await test.step('Navigate to dashboard page', async () => {
            await homePage.navigateToDashboard();
        });

        await test.step('Open Customer Data view', async () => {
            await homePage.clickDropDown();
            await homePage.clickCustomerDataView();
        });

        await test.step('Open Versicherungsfälle tab', async () => {
            await searchPage.clickVersicherungsfälle();
        });
    });

    test('should search customer by LSNR and return matching results', async ({ searchPage }) => {

        await test.step(`Search using LSNR: ${searchData.lsnr}`, async () => {
            await searchPage.enterInLSNRSearchField(searchData.lsnr);
            await searchPage.clickdialogSearchButton();
        });

        await test.step('Verify search results match the searched LSNR', async () => {
            await searchPage.verifySearchResultByLSNR(searchData.lsnr);
        });
    });

});
