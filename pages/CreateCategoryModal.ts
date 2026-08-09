import { Page, Locator, expect } from '@playwright/test';

export class CreateCategoryModal {
  readonly page: Page;
  readonly createCategoryButton: Locator;
  readonly modalHeading: Locator;
  readonly nameInput: Locator;
  readonly aiFieldDropdown: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Replace the old XPath line in your constructor with this:
this.createCategoryButton = page.getByRole('button', { name: /Create Category|Add New/i }).first();
    this.modalHeading = page.locator("xpath=//h2[normalize-space(.)='Create Category']");
    this.nameInput = page.locator("xpath=//input[@id='name']");
    this.aiFieldDropdown = page.locator("xpath=//select[@id='ai_field']");
    this.submitButton = page.locator("xpath=//button[@type='submit']");
  }

  async open() { 
    await this.createCategoryButton.click();
    await expect(this.modalHeading).toBeVisible();
  }

  async fillName(name: string) {
    await this.nameInput.fill(name);
  }

  async selectAiField(value: string) {
    await this.aiFieldDropdown.selectOption({ value });
  }

  async save() {
    await this.submitButton.click();
  }

  async createCategory(name: string, aiFieldValue: string) {
    await this.open();
    await this.fillName(name);
    await this.selectAiField(aiFieldValue);
    await this.save();
  }
}