//Global Search by Postcode
import{test} from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Global Search by Postcode', () => {

    test.beforeEach('Login and navigate to Customer Data View', async ({ homePage, searchPage }) => {
        await test.step('Navigate to dashbaord page', async () => {
            await homePage.navigateToDashboard();
        });

        await test.step('Navigate to Global Search', async () => {
            await homePage.clickDropDown();
            await homePage.clickCustomerDataView();
            await searchPage.globalSearchClick();
            
        });
    });

    test('should return matching customer records when searching by a valid postcode', async ({ searchPage }) => {

        await test.step(`Search using postcode: ${searchData.postcode}`, async () => {
            await searchPage.enterInGlobalSearchField(searchData.postcode);
        });

        await test.step('Open All Customer (Alle Kunden)', async () => {
            await searchPage.clickAlleKunden();
        });

        await test.step('Verify search results match the searched postcode', async () => {
            await searchPage.verifySearchResultsByPostcode(searchData.postcode);
        });
    });

    
});