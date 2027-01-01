interface Investment {
  min: number;
  max: number;
  range: string;
}

const NOT_LISTED: Investment = { min: 0, max: 0, range: "" };

/** Reads prices from the Excel import, e.g. "₹12 Cr", "Rs. 45 Lakhs", "100-250 Cr". */
export function parseInvestment(value: string): Investment {
  const text = value.toLowerCase().replace(/,/g, "");
  const match = text.match(/(\d+(?:\.\d+)?)\s*(?:(?:-|–|to)\s*(?:₹|rs\.?)?\s*(\d+(?:\.\d+)?)\s*)?(cr|l)/);
  if (!match) return NOT_LISTED;

  const low = parseFloat(match[1]);
  const high = match[2] ? parseFloat(match[2]) : low;

  if (match[3] === "cr") {
    return {
      min: low * 10000000,
      max: high * 10000000,
      range: low >= 100 ? "100cr+" : `${low}cr`,
    };
  }

  return {
    min: low * 100000,
    max: high * 100000,
    range: low >= 50 ? "50l-1cr" : "upto50l",
  };
}
