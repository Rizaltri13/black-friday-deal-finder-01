// Small formatting helpers for the deal finder. All money is US dollars;
// all check times are shown in UTC so a shopper anywhere reads the same
// moment the price was verified.

export function money(n) {
  return `$${Number(n).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  // Round to cents: raw float subtraction can leave a 1e-13 tail that
  // would print as $1,700.0000000000002 in a careless formatter.
  return Math.round((d.was - d.price) * 100) / 100;
}

export function checkTime(iso) {
  const dt = new Date(iso);
  return dt.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";
}

export const VERDICTS = {
  "new-low": { label: "NEW LOW", blurb: "Lowest price seen" },
  strong: { label: "STRONG DEAL", blurb: "Deep cut" },
  good: { label: "GOOD DEAL", blurb: "Solid saving" },
  routine: { label: "ROUTINE SALE", blurb: "Small cut" },
};

export function verdictLabel(v) {
  return (VERDICTS[v] || VERDICTS.routine).label;
}

export function verdictBlurb(v) {
  return (VERDICTS[v] || VERDICTS.routine).blurb;
}

// A short, honest one-liner for a deal card: what the shopper saves and
// how deep the cut is, in plain words.
export function dealLine(d) {
  return `${money(saved(d))} off (${percentOff(d)}% off list)`;
}
