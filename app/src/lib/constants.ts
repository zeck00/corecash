export const CORE_STATUSES = {
  PENDING: "pending",
  RETURNED: "returned",
  REFUNDED: "refunded",
  DISPUTED: "disputed",
  LOST: "lost",
} as const;

export type CoreStatus = (typeof CORE_STATUSES)[keyof typeof CORE_STATUSES];

export const LOST_GRACE_DAYS = 7;
export const DEFAULT_DEADLINE_DAYS = 30;

export const REMINDER_TYPES = {
  "7_day": 7,
  "3_day": 3,
  "1_day": 1,
} as const;

export type ReminderType = keyof typeof REMINDER_TYPES;
