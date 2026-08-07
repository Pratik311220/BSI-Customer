//Customer Search using city
import { config } from 'dotenv';
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search using City',()=>{
      test.beforeEach('Login', async ({ loginPage }) => {
        await loginPage.navigateTo('');
        await loginPage.login();
    });
    test('Navigate to Customer Data', async({ homePage }) => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
    });
    test('Go to All Customer', async ({ searchPage,homePage }) => {
    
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
    
    test('Verify Search Result by LSNR',async({homePage,searchPage})=>{
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickVersicherungsfälle();
        await searchPage.enterInLSNRSearchField(searchData.lsnr);
        await searchPage.clickdialogSearchButton();
        await searchPage.verifySearchResultByLSNR(searchData.lsnr);
        
        

    });
})
