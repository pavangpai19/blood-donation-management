/**
 * Calculate days since a given date string.
 */
export function daysSince(dateStr) {
  if (!dateStr) return 999;
  return Math.floor((new Date() - new Date(dateStr)) / 86400000);
}

/**
 * Check if a donor is eligible based on last donation date (90-day rule).
 */
export function isDonorEligible(lastDonated) {
  return daysSince(lastDonated) >= 90;
}

/**
 * Generate a random request/donor ID.
 */
export function generateId(prefix = "REQ") {
  return `${prefix}-${Math.floor(Math.random() * 90000 + 10000)}`;
}
