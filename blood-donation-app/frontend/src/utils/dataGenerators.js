import { KARNATAKA_DISTRICT_COORDS } from './constants';

const INVENTORY = {
  'A+': 7,
  'A-': 2,
  'B+': 6,
  'B-': 2,
  'AB+': 4,
  'AB-': 1,
  'O+': 8,
  'O-': 3,
};

const REAL_KARNATAKA_DATA = {
  Bengaluru: {
    hospitals: [
      { name: 'Victoria Hospital', latitude: 12.9635, longitude: 77.5739 },
      { name: 'Bowring and Lady Curzon Hospital', latitude: 12.9827, longitude: 77.6033 },
      { name: "St. John's Medical College Hospital", latitude: 12.9291, longitude: 77.6187 },
      { name: 'Manipal Hospital Old Airport Road', latitude: 12.9581, longitude: 77.6486 },
      { name: 'Fortis Hospital Bannerghatta Road', latitude: 12.8955, longitude: 77.5993 },
    ],
    bloodBanks: [
      { name: 'Bangalore Medical Services Trust Blood Centre', latitude: 12.9352, longitude: 77.6134 },
      { name: 'Victoria Hospital Blood Bank', latitude: 12.9632, longitude: 77.5741 },
      { name: 'Lions Blood Centre Bengaluru', latitude: 12.9916, longitude: 77.5946 },
    ],
    donors: [
      { name: 'Bengaluru A Positive Donor', blood: 'A+', latitude: 12.975, longitude: 77.598 },
      { name: 'Bengaluru O Negative Donor', blood: 'O-', latitude: 12.981, longitude: 77.61 },
    ],
  },
  Hassan: {
    hospitals: [
      { name: 'Hassan Institute of Medical Sciences Hospital', latitude: 13.0098, longitude: 76.1029 },
      { name: 'Sri Chamarajendra Hospital Hassan', latitude: 13.0053, longitude: 76.0959 },
      { name: 'Mangala Hospital Hassan', latitude: 13.0018, longitude: 76.1082 },
      { name: 'Janapriya Hospital Hassan', latitude: 13.0139, longitude: 76.1011 },
    ],
    bloodBanks: [
      { name: 'HIMS Blood Bank Hassan', latitude: 13.0101, longitude: 76.1033 },
      { name: 'Indian Red Cross Society Blood Bank Hassan', latitude: 13.0049, longitude: 76.0966 },
      { name: 'Jeevadhara Blood Bank Hassan', latitude: 13.0122, longitude: 76.0919 },
    ],
    donors: [
      { name: 'Hassan Demo Donor', blood: 'A+', latitude: 13.0082, longitude: 76.1018 },
      { name: 'Hassan Backup Donor', blood: 'A+', latitude: 13.0182, longitude: 76.112 },
    ],
  },
  Shivamogga: {
    hospitals: [
      { name: 'McGann Teaching District Hospital', latitude: 13.933, longitude: 75.5687 },
      { name: 'Nanjappa Hospital Shivamogga', latitude: 13.9319, longitude: 75.5752 },
      { name: 'Sahyadri Narayana Multispeciality Hospital', latitude: 13.9418, longitude: 75.5651 },
      { name: 'Subbaiah Hospital Shivamogga', latitude: 13.9246, longitude: 75.5715 },
    ],
    bloodBanks: [
      { name: 'McGann Hospital Blood Bank', latitude: 13.9332, longitude: 75.5689 },
      { name: 'Rotary Blood Bank Shivamogga', latitude: 13.9281, longitude: 75.5775 },
      { name: 'Indian Red Cross Blood Bank Shivamogga', latitude: 13.9367, longitude: 75.5629 },
    ],
    donors: [
      { name: 'Shivamogga A Positive Donor', blood: 'A+', latitude: 13.935, longitude: 75.57 },
      { name: 'Shivamogga B Positive Donor', blood: 'B+', latitude: 13.922, longitude: 75.565 },
    ],
  },
  Mangaluru: {
    hospitals: [
      { name: 'Wenlock District Hospital', latitude: 12.8703, longitude: 74.8448 },
      { name: 'KMC Hospital Attavar', latitude: 12.8648, longitude: 74.8452 },
      { name: 'Father Muller Medical College Hospital', latitude: 12.8831, longitude: 74.8553 },
      { name: 'A.J. Hospital and Research Centre', latitude: 12.9147, longitude: 74.8357 },
      { name: 'Yenepoya Specialty Hospital', latitude: 12.8696, longitude: 74.8422 },
    ],
    bloodBanks: [
      { name: 'Indian Red Cross Blood Bank Mangaluru', latitude: 12.869, longitude: 74.844 },
      { name: 'KMC Hospital Blood Bank Attavar', latitude: 12.8646, longitude: 74.845 },
      { name: 'Father Muller Blood Bank', latitude: 12.883, longitude: 74.855 },
    ],
    donors: [
      { name: 'Mangaluru Demo Donor', blood: 'A+', latitude: 12.872, longitude: 74.847 },
      { name: 'Mangaluru O Positive Donor', blood: 'O+', latitude: 12.89, longitude: 74.852 },
    ],
  },
  Udupi: {
    hospitals: [
      { name: 'District Hospital Udupi', latitude: 13.3414, longitude: 74.744 },
      { name: 'Kasturba Hospital Manipal', latitude: 13.3522, longitude: 74.7884 },
      { name: 'Dr. TMA Pai Hospital Udupi', latitude: 13.3382, longitude: 74.7463 },
      { name: 'Adarsha Hospital Udupi', latitude: 13.3321, longitude: 74.7428 },
    ],
    bloodBanks: [
      { name: 'Kasturba Hospital Blood Bank Manipal', latitude: 13.3524, longitude: 74.7885 },
      { name: 'District Hospital Blood Bank Udupi', latitude: 13.3415, longitude: 74.7442 },
      { name: 'Indian Red Cross Blood Bank Udupi', latitude: 13.3379, longitude: 74.7453 },
    ],
    donors: [
      { name: 'Udupi A Positive Donor', blood: 'A+', latitude: 13.341, longitude: 74.746 },
      { name: 'Udupi AB Negative Donor', blood: 'AB-', latitude: 13.35, longitude: 74.76 },
    ],
  },
};

function distanceKm(lat1, lon1, lat2, lon2) {
  const radius = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function withDistance(item, center) {
  return {
    ...item,
    distance: +distanceKm(center.latitude, center.longitude, item.latitude, item.longitude).toFixed(1),
  };
}

export function seededRand(seed) {
  let s = seed;
  return function random() {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

export function generateCityData(state, district) {
  const selectedDistrict = REAL_KARNATAKA_DATA[district] ? district : 'Bengaluru';
  const center = KARNATAKA_DISTRICT_COORDS[selectedDistrict] || KARNATAKA_DISTRICT_COORDS.Bengaluru;
  const data = REAL_KARNATAKA_DATA[selectedDistrict];

  const hospitals = data.hospitals.map((hospital, index) => ({
    ...withDistance(hospital, center),
    id: `${selectedDistrict}-hospital-${index + 1}`,
    address: `${hospital.name}, ${selectedDistrict}, ${state}`,
    phone: `+91 80${String(index + 10000000).padStart(8, '0')}`,
    urgency: index === 0 ? 'high' : index === 1 ? 'medium' : 'low',
    available: { ...INVENTORY },
    latitude: hospital.latitude,
    longitude: hospital.longitude,
  }));

  const bloodBanks = data.bloodBanks.map((bloodBank, index) => ({
    ...withDistance(bloodBank, center),
    id: `${selectedDistrict}-bloodbank-${index + 1}`,
    address: `${bloodBank.name}, ${selectedDistrict}, ${state}`,
    phone: `+91 80${String(index + 20000000).padStart(8, '0')}`,
    inventory: Object.fromEntries(
      Object.entries(INVENTORY).map(([bloodGroup, units]) => [bloodGroup, units + index])
    ),
    operatingHours: index === 0 ? '24/7' : '9:00 AM - 6:00 PM',
    latitude: bloodBank.latitude,
    longitude: bloodBank.longitude,
  }));

  const donors = data.donors.map((donor, index) => ({
    ...withDistance(donor, center),
    id: `${selectedDistrict}-donor-${index + 1}`,
    age: 26 + index * 4,
    eta: `${Math.max(6, Math.round(distanceKm(center.latitude, center.longitude, donor.latitude, donor.longitude) * 4))} min`,
    lastDonated: '2025-01-10',
    available: true,
    donations: 3 + index,
    phone: `+91 98${String(index + 30000000).padStart(8, '0')}`,
    area: selectedDistrict,
    verified: true,
    gender: index % 2 === 0 ? 'Male' : 'Female',
    weight: 64 + index * 3,
  }));

  return {
    coords: `${center.latitude.toFixed(4)}N, ${center.longitude.toFixed(4)}E`,
    hospitals,
    donors,
    bloodBanks,
  };
}
