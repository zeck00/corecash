import { z } from "zod";

export const createCoreSchema = z.object({
  part_name: z.string().min(1, "Part name is required").max(200),
  supplier: z.string().max(200).optional().default(""),
  deposit_amount: z
    .coerce.number()
    .min(0.01, "Deposit must be at least $0.01")
    .max(99999.99, "Deposit amount too large"),
  return_deadline: z.coerce.date().refine(
    (d) => d > new Date(),
    "Deadline must be in the future"
  ),
  vin: z.string().max(17, "VIN must be 17 characters or less").optional().default(""),
  notes: z.string().max(1000).optional().default(""),
});

export const updateCoreSchema = z.object({
  part_name: z.string().min(1, "Part name is required").max(200),
  supplier: z.string().max(200).optional().default(""),
  deposit_amount: z
    .coerce.number()
    .min(0.01, "Deposit must be at least $0.01")
    .max(99999.99),
  return_deadline: z.coerce.date(),
  vin: z.string().max(17).optional().default(""),
  notes: z.string().max(1000).optional().default(""),
});

export const refundSchema = z.object({
  refund_amount: z
    .coerce.number()
    .min(0.01, "Refund must be at least $0.01")
    .max(99999.99),
});

export type CreateCoreInput = z.infer<typeof createCoreSchema>;
export type UpdateCoreInput = z.infer<typeof updateCoreSchema>;
