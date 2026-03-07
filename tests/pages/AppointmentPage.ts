import { type Page, type Locator } from "@playwright/test";

export type HealthcareProgram = "Medicaid" | "Medicare" | "None";

export type Facility =
  | "Tokyo CURA Healthcare Center"
  | "Hongkong CURA Healthcare Center"
  | "Seoul CURA Healthcare Center";

export interface AppointmentDetails {
  readonly facility: Facility;
  readonly readmission: boolean;
  readonly program: HealthcareProgram;
  readonly visitDate: string;
  readonly comment: string;
}

export class AppointmentPage {
  private static readonly MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ] as const;

  readonly section: Locator;
  readonly heading: Locator;
  readonly facilitySelect: Locator;
  readonly readmissionCheckbox: Locator;
  readonly visitDateInput: Locator;
  readonly commentInput: Locator;
  readonly bookButton: Locator;
  private readonly datepickerSwitch: Locator;
  private readonly datepickerNext: Locator;
  private readonly datepickerPrev: Locator;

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
    this.datepickerSwitch = page.locator(
      ".datepicker-days .datepicker-switch",
    );
    this.datepickerNext = page.locator(".datepicker-days th.next");
    this.datepickerPrev = page.locator(".datepicker-days th.prev");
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
    await this.visitDateInput.click();

    const [dayText, monthText, yearText] = date.split("/");
    const day = Number(dayText);
    const month = Number(monthText) - 1;
    const year = Number(yearText);

    if (
      !Number.isInteger(day) ||
      !Number.isInteger(month) ||
      !Number.isInteger(year) ||
      day < 1 ||
      day > 31 ||
      month < 0 ||
      month > 11
    ) {
      throw new Error(`Invalid date format: "${date}". Expected dd/mm/yyyy.`);
    }

    let isTargetMonth = false;

    for (let i = 0; i < 120; i += 1) {
      const calendarText = (await this.datepickerSwitch.textContent())?.trim();
      if (!calendarText) {
        throw new Error("Datepicker is not visible.");
      }

      const [calendarMonthName, calendarYearText] = calendarText.split(" ");
      const calendarMonth = AppointmentPage.MONTHS.indexOf(
        calendarMonthName as (typeof AppointmentPage.MONTHS)[number],
      );
      const calendarYear = Number(calendarYearText);
      if (calendarMonth < 0 || !Number.isInteger(calendarYear)) {
        throw new Error(`Unsupported datepicker month view: "${calendarText}".`);
      }

      const diff = (year - calendarYear) * 12 + (month - calendarMonth);

      if (diff === 0) {
        isTargetMonth = true;
        break;
      }

      if (diff > 0) {
        await this.datepickerNext.click();
      } else {
        await this.datepickerPrev.click();
      }
    }

    if (!isTargetMonth) {
      throw new Error(`Cannot navigate datepicker to "${date}".`);
    }

    await this.page
      .locator(".datepicker-days td.day:not(.old):not(.new)")
      .filter({ hasText: String(day) })
      .first()
      .click();
  }

  async fillComment(comment: string): Promise<void> {
    await this.commentInput.fill(comment);
  }

  async fillAppointmentForm(details: AppointmentDetails): Promise<void> {
    await this.selectFacility(details.facility);

    if (details.readmission) {
      await this.checkReadmission();
    } else {
      await this.uncheckReadmission();
    }

    await this.selectProgram(details.program);
    await this.fillVisitDate(details.visitDate);
    await this.fillComment(details.comment);
  }

  async submitAppointment(): Promise<void> {
    await this.bookButton.click();
  }
}
