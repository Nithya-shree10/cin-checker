const TYPES = {
  PTC: "Private limited company", PLC: "Public limited company",
  OPC: "One person company", NPL: "Not-for-profit (Section 8) company",
  FTC: "Private subsidiary of a foreign company",
  FLC: "Public subsidiary of a foreign company",
  GOI: "Central government company", SGC: "State government company",
  GAP: "Public company limited by guarantee",
  GAT: "Private company limited by guarantee",
  ULL: "Public unlimited company", ULT: "Private unlimited company"
};

// These are Registrar of Companies codes, so some states have more than one
const STATES = {
  AN: "Andaman and Nicobar Islands", AP: "Andhra Pradesh", AR: "Arunachal Pradesh",
  AS: "Assam", BR: "Bihar", CH: "Chandigarh", CT: "Chhattisgarh",
  DD: "Daman and Diu", DL: "Delhi", DC: "Delhi", DN: "Dadra and Nagar Haveli",
  GA: "Goa", GJ: "Gujarat", HP: "Himachal Pradesh", HR: "Haryana", JH: "Jharkhand",
  JK: "Jammu and Kashmir", KA: "Karnataka", KL: "Kerala", LH: "Ladakh",
  LD: "Lakshadweep", MH: "Maharashtra", PN: "Maharashtra", MR: "Maharashtra",
  ME: "Maharashtra", ML: "Meghalaya", MN: "Manipur", MP: "Madhya Pradesh",
  MZ: "Mizoram", NL: "Nagaland", OD: "Odisha", OR: "Odisha", PB: "Punjab",
  PY: "Puducherry", RJ: "Rajasthan", SK: "Sikkim", TG: "Telangana",
  TS: "Telangana", TN: "Tamil Nadu", TZ: "Tamil Nadu", TR: "Tripura",
  UP: "Uttar Pradesh", UW: "Uttar Pradesh", UR: "Uttarakhand",
  UT: "Uttarakhand", WB: "West Bengal", WR: "West Bengal"
};

function checkNumber(input) {
  const value = input.toUpperCase().replace(/\s/g, "");

  if (/^[A-Z]{3}-\d{4}$/.test(value)) {
    return { value, status: "Valid", kind: "LLP", notes: [] };
  }
  if (/^[A-Z]{3}\d{4}$/.test(value)) {
    return { value, status: "Invalid", notes: ["An LLPIN needs a hyphen after the 3 letters."] };
  }
  if (value.length !== 21) {
    return { value, status: "Invalid", notes: [
      `A CIN has 21 characters and an LLPIN looks like AAA-1234. This has ${value.length}.`
    ] };
  }

  const listing = value[0];
  const industry = value.slice(1, 6);
  const state = value.slice(6, 8);
  const year = value.slice(8, 12);
  const type = value.slice(12, 15);
  const reg = value.slice(15);
  const errors = [];

  if (!/^[LU]$/.test(listing)) errors.push(`Character 1 must be L or U, not "${listing}".`);
  if (!/^\d{5}$/.test(industry)) errors.push(`Characters 2-6 must be digits, not "${industry}".`);
  if (!STATES[state]) errors.push(`Characters 7-8: "${state}" is not a known state code.`);
  if (!/^\d{4}$/.test(year) || year < 1850 || year > new Date().getFullYear()) {
    errors.push(`Characters 9-12: "${year}" is not a possible year.`);
  }
  if (!TYPES[type]) errors.push(`Characters 13-15: "${type}" is not a known company type.`);
  if (!/^\d{6}$/.test(reg)) errors.push(`Characters 16-21 must be digits, not "${reg}".`);

  if (/O/.test(industry + year + reg)) {
    errors.push("It looks like the letter O was typed where the number 0 should be.");
  }

  if (errors.length) return { value, status: "Invalid", notes: errors };

  const warnings = [];
  if (listing === "L" && ["PTC", "OPC", "ULT", "GAT", "FTC"].includes(type)) {
    warnings.push("Marked as listed, but this is a private company type.");
  }
  if (type === "OPC" && year < 2014) {
    warnings.push("One person companies began in 2014, but the year is earlier. It may have converted later.");
  }
  if (reg === "000000") warnings.push("The registration number is all zeros.");

  return {
    value,
    status: warnings.length ? "Check this" : "Valid",
    kind: "Company",
    listed: listing === "L" ? "Listed" : "Unlisted",
    state: STATES[state],
    year,
    type: TYPES[type],
    notes: warnings
  };
}
