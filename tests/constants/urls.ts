import * as dotenv from "dotenv";
import { resolve } from "node:path";

dotenv.config({ path: resolve(process.cwd(), ".env"), quiet: true });

const DEFAULT_BASE_URL = "https://katalon-demo-cura.herokuapp.com";

const envBaseUrl = process.env.CURA_BASE_URL?.trim();

export const BASE_URL = envBaseUrl || DEFAULT_BASE_URL;

export const ROUTES = {
  HOME: "/",
  APPOINTMENT: "/profile.php#appointment",
} as const;
