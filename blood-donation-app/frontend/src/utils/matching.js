/**
 * Haversine distance calculator.
 * Returns distance in kilometers between two lat/lng points.
 */
export function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Blood type compatibility map.
 * Key = recipient blood type, Value = array of compatible donor blood types.
 */
export const COMPATIBLE_DONORS = {
  'A+':  ['A+', 'A-', 'O+', 'O-'],
  'A-':  ['A-', 'O-'],
  'B+':  ['B+', 'B-', 'O+', 'O-'],
  'B-':  ['B-', 'O-'],
  'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  'AB-': ['A-', 'B-', 'AB-', 'O-'],
  'O+':  ['O+', 'O-'],
  'O-':  ['O-'],
};

/**
 * Find matching blood sources sorted by distance.
 * @param {Object} params
 * @param {string} params.bloodType - Required blood type
 * @param {number} params.latitude - User's latitude
 * @param {number} params.longitude - User's longitude
 * @param {Array} params.bloodBanks - Array of blood bank objects
 * @param {Array} params.donors - Array of donor objects
 * @param {number} [params.radiusKm=50] - Search radius in km
 * @returns {{ bloodBankResults: Array, donorResults: Array }}
 */
export function findBloodMatches({ bloodType, latitude, longitude, bloodBanks = [], donors = [], radiusKm = 50 }) {
  const compatible = COMPATIBLE_DONORS[bloodType] || [bloodType];

  // 1. Blood banks within radius with stock of the needed type
  const bloodBankResults = bloodBanks
    .map((bb) => {
      const dist = haversineDistance(latitude, longitude, bb.latitude, bb.longitude);
      const stock = bb.inventory?.[bloodType] || 0;
      return { ...bb, calculatedDistance: +dist.toFixed(1), stock };
    })
    .filter((bb) => bb.calculatedDistance <= radiusKm && bb.stock > 0)
    .sort((a, b) => a.calculatedDistance - b.calculatedDistance);

  // 2. Donors with compatible blood type, available, and eligible (last donated > 90 days ago)
  const now = Date.now();
  const donorResults = donors
    .map((d) => {
      const dist = haversineDistance(latitude, longitude, d.latitude, d.longitude);
      const daysSinceLastDonation = d.lastDonated
        ? Math.floor((now - new Date(d.lastDonated).getTime()) / 86400000)
        : 999;
      return { ...d, calculatedDistance: +dist.toFixed(1), daysSinceLastDonation };
    })
    .filter((d) =>
      compatible.includes(d.blood) &&
      d.available &&
      d.daysSinceLastDonation >= 90 &&
      d.calculatedDistance <= radiusKm
    )
    .sort((a, b) => a.calculatedDistance - b.calculatedDistance);

  return { bloodBankResults, donorResults };
}
