import { Page, expect, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class SearchPage extends BasePage {
  private readonly globalSearchButton: Locator;
  private readonly searchResults: Locator;
  private readonly mainFolders: Locator;
  private readonly alleKundenBtn: Locator;
  private readonly suchenInput: Locator;
  private readonly postSearchResults: Locator;
  private readonly firstNameSearchResult: Locator;
  private readonly kdnrSearchResult: Locator;
  //private readonly searchresultsCount: Locator;
  private readonly kdnrSearchField: Locator;
  private readonly dialogSearchButton: Locator;
  private readonly citySearchResult: Locator;
  private readonly citySearchField: Locator;
  private readonly scrollbar: Locator;
  private readonly lsnrSearchField: Locator;
  private readonly lsnrSearchResult: Locator;
  private readonly versicherungsfälleBtn: Locator;
  private readonly vsnrSearchResult: Locator;
  private readonly verträgeBtn: Locator;
  private readonly vsnrSearchField: Locator;
  private readonly organizationNameSearchField: Locator;
  private readonly organizationSearchResult: Locator;

  constructor(page: Page) {
    super(page);
    this.globalSearchButton = page.locator('//div[@aria-label="Suchen"]//span');
    this.searchResults = page.locator(
      '//div[@role="button"]//span[text()="Alle Kunden"]',
    );
    this.mainFolders = page.locator(
      '//div[@class="field alternative with-icon"]//span[@class="label"]',
    );
    this.alleKundenBtn = page.locator(
      '//div[@role="button"]//span[text()="Alle Kunden"]',
    );
    this.suchenInput = page.locator('//input[@class="search-outline-field"]');
    this.postSearchResults = page.locator(
      "//div[@class='table-row'][2]/div[normalize-space(@class)='table-cell white-space-nowrap halign-left']/span[text()='31675'][1]",
    );
    this.firstNameSearchResult = page.locator(
      '(//*[contains(text(), "Sonja")])[1]',
    );
    this.kdnrSearchResult = page.locator(
      '//span[contains(text(),"101564407")]',
    );
    this.kdnrSearchField = page.getByLabel("KDNR");
    this.dialogSearchButton = page.getByRole("menuitem", { name: "Suche" });
    this.citySearchResult = page.locator(
      "//div[contains(@class,'table-row first')]/div/span[text()='Schweinfurt']",
    );
    this.citySearchField = page
      .getByRole("textbox", { name: "PLZ/Ort" })
      .nth(1);
    this.scrollbar = page.locator(
      '//div[normalize-space(@class) ="scrollbar-thumb-handle x-axis"]',
    );
    this.lsnrSearchField = page.getByLabel("LSNR");
    this.versicherungsfälleBtn = page.locator(
      '//div[@role="button"]//span[text()="Versicherungsfälle"]',
    );
    this.lsnrSearchResult = page.getByRole("gridcell", { name: "46098005140" });
    //this.vsnrSearchResult=page.getByRole('gridcell',{name:"Holdger Ytlyqxygdqyolotkxfu I42trhw"});
    this.vsnrSearchResult = page.locator(
      '//div[@role="gridcell"]/span[text()="Holdger Ytlyqxygdqyolotkxfu I42trhw"]',
    );
    this.verträgeBtn = page.locator(
      '//div[@role="button"]//span[text()="Verträge"]',
    );
    this.vsnrSearchField = page.getByLabel("VSNR");
    // TODO(needs clarification): verify the organization name field label against the application.
    this.organizationNameSearchField = page.getByLabel("Name");
    this.organizationSearchResult = page.getByText("Light Lichttechnik", {
      exact: true,
    });
  }
  async globalSearchClick() {
    await this.globalSearchButton.click();
  }

  async verifySearchResults() {
    const results = this.searchResults;
    ///await expect(results).toContainText(expectedText);
    await expect(results).toContainText("Alle Kunden");
  }
  async verifyMainFolders(expectedOptions: string[]) {
    await expect(this.mainFolders).toHaveCount(expectedOptions.length);
    const optionsText = await this.mainFolders.allTextContents();
    console.log(optionsText);
    expect(optionsText).toEqual(expectedOptions);
  }
  async clickAlleKunden() {
    await this.alleKundenBtn.click();
  }

  async clickVersicherungsfälle() {
    await this.versicherungsfälleBtn.click();
  }

  async clickdialogSearchButton() {
    await this.dialogSearchButton.click();
  }

  async enterInGlobalSearchField(text: string) {
    await this.sendKeys(this.suchenInput, text);
  }

  async enterInKDNRSearchField(expectedText: string) {
    await this.kdnrSearchField.fill(expectedText);
  }

  async enterInCityField(expectedText: string) {
    await this.citySearchField.fill(expectedText);
  }

  async enterInLSNRSearchField(expectedText: string) {
    await this.lsnrSearchField.fill(expectedText);
  }

  async verifySearchResultsByPostcode(expectedText: string) {
    await expect(this.postSearchResults).toContainText(expectedText);
  }

  async verifySearchResultsByFirstName(expectedText: string) {
    await expect(this.firstNameSearchResult).toContainText(expectedText);
  }

  async verifySearchResultsByKDNR(expectedText: string) {
    await expect(this.kdnrSearchResult).toContainText(expectedText);
  }

  async verifySearchResultByCity(expectedText: string) {
    await expect(this.citySearchResult).toContainText(expectedText);
  }

  async verifySearchResultByLSNR(expectedText: string) {
    await expect(this.lsnrSearchResult).toContainText(expectedText);
  }

  async verifySearchResultByVSNR(expectedText: string) {
    await expect(this.vsnrSearchResult).toContainText(expectedText);
  }

  async clickVerträgeBtn() {
    await this.verträgeBtn.click();
  }
  async enterInVSNRSearchField(expectedText: string) {
    await this.vsnrSearchField.fill(expectedText);
  }

  async enterInOrganizationNameSearchField(expectedText: string) {
    await this.organizationNameSearchField.fill(expectedText);
  }

  async verifyOrganizationSearchResult(expectedText: string) {
    await expect(this.organizationSearchResult).toContainText(expectedText);
  }

  // async moveScrollbar(){
  //    await this.scrollbar.evaluate((el:HTMLElement) => {
  //      el.scrollLeft += 300;
  //     });

  //     await this.scrollbar.scrollIntoViewIfNeeded()
  // }

  // async verifySearchResultsCount(expectedCount: number) {
  //     const countText = await this.searchresultsCount.textContent();
  //     const count = parseInt(countText ?? '0', 10);
  //     expect(count).toBe(expectedCount);
  // }
  // async verifyNoResults() {
  //     const noResultsMessage = page.locator('//div[@class="no-results"]');
  //     await expect(noResultsMessage).toBeVisible();
  // }
  // async verifyResultsCount(expectedCount: number) {
  //     const results = page.locator('//div[@class="search-results"]//p');
  //     await expect(results).toHaveCount(expectedCount);
  // }
}
