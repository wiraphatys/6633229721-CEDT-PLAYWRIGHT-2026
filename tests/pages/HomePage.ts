import { type Page, type Locator } from "@playwright/test";
import { BASE_URL } from "../constants/urls";

export class HomePage {
  private readonly makeAppointmentLink: Locator;

  constructor(private readonly page: Page) {
    this.makeAppointmentLink = page.getByRole("link", {
      name: "Make Appointment",
    });
  }

  async navigateTo(): Promise<void> {
    await this.page.goto(BASE_URL);
  }

  async clickMakeAppointment(): Promise<void> {
    await this.makeAppointmentLink.click();
  }
}
