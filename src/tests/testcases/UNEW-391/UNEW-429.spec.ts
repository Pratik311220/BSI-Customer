//Customer Search using KDNR
import { config } from 'dotenv';
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';

test.describe('Customer Search Using KDNR',()=>{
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
        await searchPage.clickAlleKunden();
    });
    
    test('Enter KDNR in the Volltext field and Search',async({homePage,searchPage})=>{
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
        await searchPage.enterInKDNRSearchField('101564407');
        await searchPage.clickdialogSearchButton();

    });
    
    test('Verify Search Result by KDNR',async({homePage,searchPage})=>{
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
        await searchPage.enterInKDNRSearchField('101564407');
        await searchPage.clickdialogSearchButton();
        await searchPage.verifySearchResultsByKDNR('101564407');

    });
})
