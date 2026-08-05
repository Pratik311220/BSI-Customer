//Customer Search using KDNR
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
        await searchPage.clickAlleKunden();
    });
    
    test('Enter City in the City field and Search',async({homePage,searchPage})=>{
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
        await searchPage.enterInCityField(searchData.city);
        await searchPage.clickdialogSearchButton();

    });
    
    test('Verify Search Result by City',async({homePage,searchPage})=>{
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
        await searchPage.clickAlleKunden();
        await searchPage.enterInCityField(searchData.city);
        await searchPage.clickdialogSearchButton();
        await searchPage.verifySearchResultByCity(searchData.city);
        
        

    });
})
