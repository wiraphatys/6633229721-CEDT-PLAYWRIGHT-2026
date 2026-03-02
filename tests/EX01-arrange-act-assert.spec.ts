import { test, expect } from "@playwright/test";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { AppointmentPage } from "./pages/AppointmentPage";
import { VALID_USER, INVALID_USERS } from "./constants/credentials";

test.describe("Login Flow", () => {
  test("should navigate to appointment page on valid credentials", async ({
    page,
  }) => {
    // Arrange
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const appointmentPage = new AppointmentPage(page);

    // Act
    await homePage.navigateTo();
    await homePage.clickMakeAppointment();
    await loginPage.login(VALID_USER);

    // Assert
    await expect(appointmentPage.section).toBeVisible();
    await expect(appointmentPage.heading).toBeVisible();
    await expect(appointmentPage.facilitySelect).toBeVisible();
    await expect(appointmentPage.bookButton).toBeVisible();
  });

  test("should show error on incorrect password", async ({ page }) => {
    // Arrange
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const appointmentPage = new AppointmentPage(page);

    // Act
    await homePage.navigateTo();
    await homePage.clickMakeAppointment();
    await loginPage.login(INVALID_USERS.wrongPassword);

    // Assert
    await expect(loginPage.getErrorMessage()).toBeVisible();
    await expect(appointmentPage.section).not.toBeVisible();
  });

  test("should show error on incorrect username", async ({ page }) => {
    // Arrange
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const appointmentPage = new AppointmentPage(page);

    // Act
    await homePage.navigateTo();
    await homePage.clickMakeAppointment();
    await loginPage.login(INVALID_USERS.wrongUsername);

    // Assert
    await expect(loginPage.getErrorMessage()).toBeVisible();
    await expect(appointmentPage.section).not.toBeVisible();
  });
});
