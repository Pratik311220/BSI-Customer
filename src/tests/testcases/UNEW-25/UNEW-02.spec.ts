import { test } from "../../../fixtures/basefixture";
import searchData from "../../../testdata/searchData.json";

test.describe("Completed business transaction for a customer", () => {
  test("should save the step transaction with status Completed", async ({
    homePage,
    searchPage,
    customerPage,
  }) => {
    // TODO(needs clarification): verify the selected customer has an active contract before starting the process.
    await test.step("Launch the ECS application", async () => {
      await homePage.navigateToDashboard();
    });

    await test.step(`Start the process with customer KDNR: ${searchData.transactionKdnr}`, async () => {
      await searchPage.globalSearchClick();
      await searchPage.enterInGlobalSearchField(searchData.transactionKdnr);
    });

    await test.step("Search the customer through global search", async () => {
      await searchPage.clickdialogSearchButton();
    });

    await test.step("Open the customer", async () => {
      await customerPage.openCustomerByKDNR(searchData.transactionKdnr);
    });

    await test.step("Navigate to Parallel Operation", async () => {
      await customerPage.navigateToParallelOperation();
    });

    await test.step("Open the New service card created tooltip", async () => {
      await customerPage.openNewServiceCardCreatedTooltip();
    });

    await test.step("Complete the step assistant", async () => {
      await customerPage.completeStepAssistant();
    });

    await test.step("Click the close button", async () => {
      await customerPage.clickCloseButton();
    });

    await test.step("Open the Business transaction section", async () => {
      await customerPage.openBusinessTransactions();
    });

    await test.step('Verify the transaction has status "Completed"', async () => {
      await customerPage.verifyTransactionStatus("Completed");
    });
  });
});
