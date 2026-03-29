import { z } from "zod";

export const quoteSchema = z.object({
  insuranceType: z.literal("car"),
  person: z.object({
    age: z.number().int().min(18).max(100),
    zipCode: z.string().regex(/^\d{4}$/),
    yearsLicensed: z.number().int().min(0).max(80),
    claimsLast5Years: z.number().int().min(0).max(20)
  }),
  car: z.object({
    plate: z.string().optional(),
    make: z.string().optional(),
    model: z.string().optional(),
    year: z.number().int().min(1980).max(new Date().getFullYear() + 1),
    fuelType: z.enum(["petrol", "diesel", "hybrid", "electric"]),
    annualMileage: z.number().int().min(1000).max(100000),
    ownership: z.enum(["owned", "leased"])
  }),
  coveragePreferences: z.object({
    liability: z.boolean(),
    comprehensive: z.boolean(),
    roadside: z.boolean(),
    driverCoverage: z.boolean(),
    glass: z.boolean(),
    deductiblePreference: z.number().int().min(0).max(20000)
  }),
  consents: z.object({
    comparison: z.literal(true),
    leadForwarding: z.boolean()
  })
});

export const leadSchema = z.object({
  quoteRequestId: z.string().min(1),
  insurerKey: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6)
});

export const adminLoginSchema = z.object({
  password: z.string().min(1)
});
