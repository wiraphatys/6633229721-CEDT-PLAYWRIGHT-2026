import { test, expect } from "@playwright/test";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import {
  AppointmentPage,
  type AppointmentDetails,
} from "./pages/AppointmentPage";
import { ConfirmationPage } from "./pages/ConfirmationPage";
import { VALID_USER } from "./constants/credentials";

test.describe("Make Appointment Flow", () => {
  test("should make an appointment successfully", async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const appointmentPage = new AppointmentPage(page);
    const confirmationPage = new ConfirmationPage(page);

    const appointmentDetails: AppointmentDetails = {
      facility: "Tokyo CURA Healthcare Center",
      readmission: true,
      program: "Medicare",
      visitDate: "30/12/2026",
      comment: "Automated booking via Playwright POM",
    };

    await homePage.navigateTo();
    await homePage.clickMakeAppointment();
    await loginPage.login(VALID_USER);
    await expect(appointmentPage.heading).toBeVisible();

    await appointmentPage.fillAppointmentForm(appointmentDetails);
    await expect(appointmentPage.visitDateInput).toHaveValue(
      appointmentDetails.visitDate,
    );
    await appointmentPage.submitAppointment();

    await expect(confirmationPage.section).toBeVisible();
    await expect(confirmationPage.heading).toBeVisible();
    await expect(confirmationPage.facilityValue).toHaveText(
      appointmentDetails.facility,
    );
    await expect(confirmationPage.readmissionValue).toHaveText("Yes");
    await expect(confirmationPage.programValue).toHaveText(
      appointmentDetails.program,
    );
    await expect(confirmationPage.visitDateValue).toHaveText(
      appointmentDetails.visitDate,
    );
    await expect(confirmationPage.commentValue).toHaveText(
      appointmentDetails.comment,
    );
  });
});
