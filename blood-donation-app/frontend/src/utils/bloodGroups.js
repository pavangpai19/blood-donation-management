const DISPLAY_TO_API = {
  'A+': 'A_POS',
  'A-': 'A_NEG',
  'B+': 'B_POS',
  'B-': 'B_NEG',
  'AB+': 'AB_POS',
  'AB-': 'AB_NEG',
  'O+': 'O_POS',
  'O-': 'O_NEG',
};

const API_TO_DISPLAY = Object.fromEntries(
  Object.entries(DISPLAY_TO_API).map(([display, api]) => [api, display])
);

export function toApiBloodGroup(value) {
  return DISPLAY_TO_API[value] || value;
}

export function toDisplayBloodGroup(value) {
  return API_TO_DISPLAY[value] || value;
}
