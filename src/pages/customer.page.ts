import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class CustomerPage extends BasePage {
  private readonly parallelOperation: Locator;
  private readonly serviceCardTooltip: Locator;
  private readonly completeStepAssistantButton: Locator;
  private readonly closeButton: Locator;
  private readonly businessTransactionsSection: Locator;
  private readonly completedTransaction: Locator;

  constructor(page: Page) {
    super(page);
    // TODO(needs clarification): verify the labels used by the Parallel Operation flow.
    this.parallelOperation = page.getByText("Parallel Operation", {
      exact: true,
    });
    this.serviceCardTooltip = page.getByText("New service card created", {
      exact: true,
    });
    this.completeStepAssistantButton = page.getByRole("button", {
      name: /complete/i,
    });
    this.closeButton = page.getByRole("button", { name: /close/i });
    this.businessTransactionsSection = page.getByText("Business transactions", {
      exact: true,
    });
    this.completedTransaction = page.getByText("Completed", { exact: true });
  }

  async openCustomerByKDNR(kdnr: string) {
    await this.page.getByText(kdnr, { exact: true }).click();
  }

  async navigateToParallelOperation() {
    await this.parallelOperation.click();
  }

  async openNewServiceCardCreatedTooltip() {
    await this.serviceCardTooltip.click();
  }

  async completeStepAssistant() {
    await this.completeStepAssistantButton.click();
  }

  async clickCloseButton() {
    await this.closeButton.click();
  }

  async openBusinessTransactions() {
    await this.businessTransactionsSection.click();
  }

  async verifyTransactionStatus(expectedStatus: string) {
    await expect(this.completedTransaction).toHaveText(expectedStatus);
  }
}
