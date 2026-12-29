import { z } from "zod";
import { services } from "./spring-data";
export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid business email.").max(255),
  company: z.string().trim().min(2, "Please enter your company.").max(150),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine(
      (value) => !value || /^[+\d\s().-]{6,40}$/.test(value),
      "Please enter a valid phone number.",
    ),
  service: z
    .string()
    .refine(
      (value) => services.some((s) => s.title === value) || value === "Not sure yet",
      "Please choose a service.",
    ),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(3000),
  preferred_date: z
    .string()
    .refine(
      (value) =>
        !value ||
        (/^\d{4}-\d{2}-\d{2}$/.test(value) &&
          !Number.isNaN(Date.parse(value)) &&
          value >= new Date().toISOString().slice(0, 10)),
      "Choose today or a future date.",
    ),
  preferred_time: z
    .string()
    .refine(
      (value) => !value || ["09:00–12:00", "12:00–15:00", "15:00–18:00"].includes(value),
      "Choose a valid time window.",
    ),
  trap: z.string().max(200),
});
