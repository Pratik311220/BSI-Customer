//Verify Customer using LSNR
import { config } from 'dotenv';
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Find Customer using LSNR',()=>{
      test.beforeEach('Login', async ({ loginPage }) => {
        await loginPage.navigateTo('');
        await loginPage.login();
    });
    test('Navigate to Customer Data', async({ homePage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
    });
    test('Go to Versicherungsfälle tab', async ({ searchPage,homePage }) => {
    
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickVersicherungsfälle();
    });

    test('Enter LSNR in the LSNR field and Search',async({homePage,searchPage})=>{
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickVersicherungsfälle();
        await searchPage.enterInLSNRSearchField(searchData.lsnr);
        await searchPage.clickdialogSearchButton();
       
    });

    test('Verify Customer results by using LSNR',async({homePage,searchPage})=>{
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickVersicherungsfälle();
        await searchPage.enterInLSNRSearchField(searchData.lsnr);
        await searchPage.clickdialogSearchButton();
        await searchPage.verifySearchResultByLSNR(searchData.lsnr);

    });


});