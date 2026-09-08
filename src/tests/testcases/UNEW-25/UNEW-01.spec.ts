// Organization Search by Name
import { test } from "../../../fixtures/basefixture";
import searchData from "../../../testdata/searchData.json";

test.describe("Organization Search by Name", () => {
  test.beforeEach(
    "Navigate to All Customer view",
    async ({ homePage, searchPage }) => {
      await test.step("Navigate to dashboard page", async () => {
        await homePage.navigateToDashboard();
      });

      await test.step("Open Customer Data view", async () => {
        await homePage.clickDropDown();
        await homePage.clickCustomerDataView();
      });

      await test.step("Open All Customer (Alle Kunden)", async () => {
        await searchPage.clickAlleKunden();
      });
    },
  );

  test("should search for an organization by name and show matching results", async ({
    searchPage,
  }) => {
    await test.step(`Enter organization name: ${searchData.organizationName}`, async () => {
      await searchPage.enterInOrganizationNameSearchField(
        searchData.organizationName,
      );
    });

    await test.step("Submit the organization search", async () => {
      await searchPage.clickdialogSearchButton();
    });

    await test.step(`Verify matching organization result: ${searchData.organizationResult}`, async () => {
      await searchPage.verifyOrganizationSearchResult(
        searchData.organizationResult,
      );
    });
  });
});
