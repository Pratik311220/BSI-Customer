import{test,expect,Locator} from "@playwright/test";

test("Verify Playwright Locators", async({page})=>{

    await page.goto("https://test.ergo.bsi.cloud/bsicrm/login");


    let title: string= await page.title();
    let url: string= await page.url();
    console.log("Title= ",title);
    console.log("URL=",url);

    await page.getByPlaceholder("Benutzer").fill("10020910@ergo.com");

    //using getByPlaceholder()
    await page.getByPlaceholder("Passwort").fill("Pk@311220#ergo");

    //using getByRole()- used for interactive elements like button,radiobox, checkboxes, headings, lists, table
    await page.locator(".login-button").click(); 

  // expect(page.getByRole("strong",{name:'Willkommen Pratik Kakade!'})).toBeVisible();

    //click on action menu 
    await page.locator('.action.view-menu[role="button"]').click();

    //clikc on menu item
    await page.getByRole('menuitem', { name: 'Customer Data' }).click();

    //click on all customers
    await page.getByRole('treeitem',{name:'Alle Kunden'}).click();

    //fill the volltext

    await page.getByLabel('Volltext').fill("101617147");

    //click on search icon

    await page.getByRole('menuitem', { name: 'Suche' }).click();

    //Using getByText()- used for Non interactive elements like p, h1,h2 strong, div
   const result: Locator = page.getByText("101617147");
   await expect(result).toBeVisible();
   console.log("Result text:", await result.textContent());

    


    
    
    

}


)