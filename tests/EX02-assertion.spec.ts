import { test, expect } from "@playwright/test";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { AppointmentPage, type Facility } from "./pages/AppointmentPage";
import { VALID_USER } from "./constants/credentials";
import { getTodayFormatted } from "./utils/date";

test.describe("Appointment Form", () => {
  let homePage: HomePage;
  let loginPage: LoginPage;
  let appointmentPage: AppointmentPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    appointmentPage = new AppointmentPage(page);

    await homePage.navigateTo();
    await homePage.clickMakeAppointment();
    await loginPage.login(VALID_USER);
    await expect(appointmentPage.heading).toBeVisible();
  });

  test("should display the appointment form heading", async () => {
    await expect(appointmentPage.heading).toBeVisible();
  });

  test("should allow selecting each facility option", async () => {
    const facilities: Facility[] = [
      "Tokyo CURA Healthcare Center",
      "Hongkong CURA Healthcare Center",
      "Seoul CURA Healthcare Center",
    ];

    for (const facility of facilities) {
      await appointmentPage.selectFacility(facility);
      await expect(appointmentPage.facilitySelect).toHaveValue(facility);
    }
  });

  test("should toggle hospital readmission checkbox", async () => {
    await appointmentPage.checkReadmission();
    await expect(appointmentPage.readmissionCheckbox).toBeChecked();

    await appointmentPage.uncheckReadmission();
    await expect(appointmentPage.readmissionCheckbox).not.toBeChecked();
  });

  test("should allow selecting each healthcare program", async ({ page }) => {
    const programs = [
      { label: "Medicaid", locator: page.locator("#radio_program_medicaid") },
      { label: "None", locator: page.locator("#radio_program_none") },
      { label: "Medicare", locator: page.locator("#radio_program_medicare") },
    ] as const;

    for (const { label, locator } of programs) {
      await appointmentPage.selectProgram(label);
      await expect(locator).toBeChecked();
    }
  });

  test("should accept a visit date", async () => {
    const visitDate = getTodayFormatted();
    await appointmentPage.fillVisitDate(visitDate);
    await expect(appointmentPage.visitDateInput).toHaveValue(visitDate);
  });

  test("should accept a comment", async () => {
    const comment = "test comment";
    await appointmentPage.fillComment(comment);
    await expect(appointmentPage.commentInput).toHaveValue(comment);
  });

  test("should have a visible and enabled book appointment button", async () => {
    await expect(appointmentPage.bookButton).toBeVisible();
    await expect(appointmentPage.bookButton).toBeEnabled();
  });
});
