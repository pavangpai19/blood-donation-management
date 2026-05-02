/**
 * Returns a color string for a given urgency level.
 */
export function urgencyColor(urgency) {
  const map = {
    critical: "#ff2d55",
    high: "#ff6b35",
    medium: "#ffc300",
    low: "#06d6a0",
  };
  return map[urgency] || "#06d6a0";
}

/**
 * Returns a color string for a given request status.
 */
export function statusColor(status) {
  const map = {
    critical: "#ff2d55",
    processing: "#ffc300",
    fulfilled: "#06d6a0",
  };
  return map[status] || "#fff";
}
