import { type Page, type Locator } from "@playwright/test";

export class ConfirmationPage {
  readonly section: Locator;
  readonly heading: Locator;
  readonly facilityValue: Locator;
  readonly readmissionValue: Locator;
  readonly programValue: Locator;
  readonly visitDateValue: Locator;
  readonly commentValue: Locator;

  constructor(page: Page) {
    this.section = page.locator("section#summary");
    this.heading = page.getByRole("heading", {
      name: "Appointment Confirmation",
      level: 2,
    });
    this.facilityValue = page.locator("#facility");
    this.readmissionValue = page.locator("#hospital_readmission");
    this.programValue = page.locator("#program");
    this.visitDateValue = page.locator("#visit_date");
    this.commentValue = page.locator("#comment");
  }
}
