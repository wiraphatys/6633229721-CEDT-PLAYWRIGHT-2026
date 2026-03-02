import { type Page, type Locator } from "@playwright/test";

export type HealthcareProgram = "Medicaid" | "Medicare" | "None";

export type Facility =
  | "Tokyo CURA Healthcare Center"
  | "Hongkong CURA Healthcare Center"
  | "Seoul CURA Healthcare Center";

export class AppointmentPage {
  readonly section: Locator;
  readonly heading: Locator;
  readonly facilitySelect: Locator;
  readonly readmissionCheckbox: Locator;
  readonly visitDateInput: Locator;
  readonly commentInput: Locator;
  readonly bookButton: Locator;

  constructor(private readonly page: Page) {
    this.section = page.locator("section#appointment");
    this.heading = page.getByRole("heading", {
      name: "Make Appointment",
      level: 2,
    });
    this.facilitySelect = page.getByLabel("Facility");
    this.readmissionCheckbox = page.locator("#chk_hospotal_readmission");
    this.visitDateInput = page.locator("#txt_visit_date");
    this.commentInput = page.getByRole("textbox", { name: "Comment" });
    this.bookButton = page.getByRole("button", { name: "Book Appointment" });
  }

  async isLoaded(): Promise<boolean> {
    return this.section.isVisible();
  }

  async selectFacility(facility: Facility): Promise<void> {
    await this.facilitySelect.selectOption(facility);
  }

  async checkReadmission(): Promise<void> {
    await this.readmissionCheckbox.check();
  }

  async uncheckReadmission(): Promise<void> {
    await this.readmissionCheckbox.uncheck();
  }

  async selectProgram(program: HealthcareProgram): Promise<void> {
    await this.page.getByLabel(program).check();
  }

  async fillVisitDate(date: string): Promise<void> {
    await this.visitDateInput.fill(date);
  }

  async fillComment(comment: string): Promise<void> {
    await this.commentInput.fill(comment);
  }
}
