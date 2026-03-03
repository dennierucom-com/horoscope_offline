export const SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer',
  'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

export const CURRENT_SATURN_SIGN = 'Pisces';

/**
 * Determines the Sadesati status based on user's moon sign and current Saturn position.
 * @param {string} userMoonSign
 * @param {string} currentSaturnSign
 * @returns {string} status
 */
export const getSadesatiStatus = (userMoonSign, currentSaturnSign) => {
  const moonIdx = SIGNS.indexOf(userMoonSign);
  const saturnIdx = SIGNS.indexOf(currentSaturnSign);

  if (moonIdx === -1 || saturnIdx === -1) return 'Inactive';

  // Calculate position relative to Moon (1-indexed, 1 is same sign, 12 is previous sign, 2 is next sign)
  // (saturnIdx - moonIdx + 12) % 12 + 1
  const relativePos = ((saturnIdx - moonIdx + 12) % 12) + 1;

  if (relativePos === 12) return 'Phase 1: Rising';
  if (relativePos === 1) return 'Phase 2: Peak';
  if (relativePos === 2) return 'Phase 3: Setting';

  return 'Inactive';
};

/**
 * Simplified Moon Sign calculation for MVP.
 * In a real app, this would use ephemeris data and birth time.
 */
export const calculateMoonSign = (year, month, day) => {
  const y = parseInt(year) || 0;
  const m = parseInt(month) || 0;
  const d = parseInt(day) || 0;

  // Deterministic but simple formula for MVP
  const index = (y + m + d) % 12;
  return SIGNS[index];
};
