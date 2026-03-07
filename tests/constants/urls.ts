const DEFAULT_BASE_URL = "https://katalon-demo-cura.herokuapp.com";

export const BASE_URL = process.env.CURA_BASE_URL ?? DEFAULT_BASE_URL;

export const ROUTES = {
  HOME: "/",
  APPOINTMENT: "/profile.php#appointment",
} as const;
