import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDaysRemaining(deadline: string | Date): number {
  const deadlineDate = new Date(deadline);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deadlineDate.setHours(0, 0, 0, 0);
  return Math.ceil(
    (deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
}

export type UrgencyLevel = "safe" | "warning" | "urgent" | "due-today" | "overdue";

export function getUrgencyLevel(daysRemaining: number): UrgencyLevel {
  if (daysRemaining > 7) return "safe";
  if (daysRemaining >= 4) return "warning";
  if (daysRemaining >= 1) return "urgent";
  if (daysRemaining === 0) return "due-today";
  return "overdue";
}

export function getUrgencyColor(level: UrgencyLevel): string {
  switch (level) {
    case "safe":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "warning":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "urgent":
      return "bg-orange-100 text-orange-800 border-orange-200";
    case "due-today":
      return "bg-red-100 text-red-800 border-red-200";
    case "overdue":
      return "bg-neutral-900 text-white border-neutral-700";
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getDaysLabel(days: number): string {
  if (days === 0) return "Due today";
  if (days === 1) return "1 day left";
  if (days < 0) return `${Math.abs(days)}d overdue`;
  return `${days} days left`;
}
