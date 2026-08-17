//Global Search by Postcode
import{test} from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

// test.describe('Global Search by Postcode', () => {

//     test.beforeEach('Login', async ({ loginPage }) => {
//         await loginPage.navigateTo('');
//         await loginPage.login();
//     });
//     test('Go to All Customer', async ({ searchPage,homePage }) => {
//         await homePage.clickDropDown();
//         await homePage.clickCustomerDataView();
//         await searchPage.globalSearchClick();
//         await searchPage.clickAlleKunden();
//     });
//     test('Search by Postcode', async ({ searchPage,homePage }) => {
//         await homePage.clickDropDown();
//         await homePage.clickCustomerDataView();
//         await searchPage.globalSearchClick();
//         await searchPage.clickAlleKunden();
//         await searchPage.enterInGlobalSearchField(searchData.postcode);
//     });
//     test('Verify Search results by Postcode', async ({ searchPage,homePage }) => {
//         await homePage.clickDropDown();
//         await homePage.clickCustomerDataView();
//         await searchPage.globalSearchClick();
//         await searchPage.clickAlleKunden();
//         await searchPage.enterInGlobalSearchField(searchData.postcode);
//         await searchPage.verifySearchResultsByPostcode(searchData.postcode);
//     });
// });


test.describe('Global Search by Postcode', () => {

    test.beforeEach('Login and navigate to Customer Data View', async ({ loginPage, homePage, searchPage }) => {
        await test.step('Login to application', async () => {
            await loginPage.navigateTo('');
            await loginPage.login();
        });

        await test.step('Navigate to All Customer view', async () => {
            await homePage.clickDropDown();
            await homePage.clickCustomerDataView();
            await searchPage.globalSearchClick();
            await searchPage.clickAlleKunden();
        });
    });

    test('should return matching customer records when searching by a valid postcode', async ({ searchPage }) => {

        await test.step(`Search using postcode: ${searchData.postcode}`, async () => {
            await searchPage.enterInGlobalSearchField(searchData.postcode);
        });

        await test.step('Verify search results match the searched postcode', async () => {
            await searchPage.verifySearchResultsByPostcode(searchData.postcode);
        });
    });

    
});