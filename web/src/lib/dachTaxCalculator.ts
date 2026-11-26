export type DachCountry = "DE" | "AT" | "CH";
export type GermanTaxClass = 1 | 2 | 3 | 4 | 5;

export interface NetSalaryBreakdown {
  grossAnnual: number;
  grossMonthly: number;
  incomeTaxAnnual: number;
  socialSecurityAnnual: number;
  netAnnual: number;
  netMonthly: number;
  effectiveDeductionPct: number;
}

export function parseEuroString(raw: string): number {
  const digits = raw.replace(/[^0-9]/g, "");
  const parsed = Number(digits);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 60000;
}

export function formatEuro(amount: number, locale: "de" | "en" | "tr" = "de"): string {
  const rounded = Math.round(amount);
  const formatted = rounded.toLocaleString(locale === "en" ? "en-US" : "de-DE");
  return `${formatted} €`;
}

/**
 * Pragmatic 2026 DACH net salary estimator covering:
 * - DE: Income tax curve (Grundfreibetrag ~12,096 €, progression zones, Steuerklasse I-V, GKV/PV/RV/AV caps, optional Werkstudent 20h privilege)
 * - AT: 14-month structure (13th/14th Urlaubs-/Weihnachtsgeld taxed at preferential 6% rate + SV ~18.12%)
 * - CH: Average cantonal/federal/AHV/ALV/BVG deduction curve (~19%–29% depending on income)
 */
export function calculateDachNetSalary(params: {
  grossAnnual: number;
  country?: DachCountry;
  taxClass?: GermanTaxClass;
  churchTax?: boolean;
  isWorkingStudent?: boolean;
}): NetSalaryBreakdown {
  const grossAnnual = Math.max(0, Math.round(params.grossAnnual));
  const country = params.country || "DE";
  const taxClass = params.taxClass || 1;
  const churchTax = Boolean(params.churchTax);
  const isWorkingStudent = Boolean(params.isWorkingStudent);

  if (grossAnnual === 0) {
    return {
      grossAnnual: 0,
      grossMonthly: 0,
      incomeTaxAnnual: 0,
      socialSecurityAnnual: 0,
      netAnnual: 0,
      netMonthly: 0,
      effectiveDeductionPct: 0,
    };
  }

  if (country === "CH") {
    // Switzerland: AHV/IV/EO + ALV + BVG pension (~13.5%), plus federal/cantonal tax (progressive ~6% to ~21%)
    const socialRate = 0.135;
    const socialSecurityAnnual = Math.round(grossAnnual * socialRate);
    const taxable = Math.max(0, grossAnnual - socialSecurityAnnual);
    let taxRate = 0.07;
    if (taxable > 60000) taxRate = 0.115;
    if (taxable > 90000) taxRate = 0.155;
    if (taxable > 130000) taxRate = 0.195;
    if (taxable > 180000) taxRate = 0.23;
    const incomeTaxAnnual = Math.round(taxable * taxRate);
    const netAnnual = Math.max(0, grossAnnual - socialSecurityAnnual - incomeTaxAnnual);
    return {
      grossAnnual,
      grossMonthly: Math.round(grossAnnual / 12),
      incomeTaxAnnual,
      socialSecurityAnnual,
      netAnnual,
      netMonthly: Math.round(netAnnual / 12),
      effectiveDeductionPct: Math.round(((grossAnnual - netAnnual) / grossAnnual) * 100),
    };
  }

  if (country === "AT") {
    // Austria: SV ~18.07% up to Höchstbeitragsgrundlage (~90,300 €/yr); 1/7th (13th+14th salary) taxed at ~6%
    const svBase = Math.min(grossAnnual, 90300);
    const socialSecurityAnnual = Math.round(svBase * 0.1807);
    const regularGross = grossAnnual * (12 / 14);
    const bonusGross = grossAnnual * (2 / 14);
    const regularTaxable = Math.max(0, regularGross - socialSecurityAnnual * (12 / 14));

    let regTax = 0;
    if (regularTaxable > 13308) {
      regTax += (Math.min(regularTaxable, 21617) - 13308) * 0.2;
    }
    if (regularTaxable > 21617) {
      regTax += (Math.min(regularTaxable, 35836) - 21617) * 0.3;
    }
    if (regularTaxable > 35836) {
      regTax += (Math.min(regularTaxable, 69166) - 35836) * 0.4;
    }
    if (regularTaxable > 69166) {
      regTax += (Math.min(regularTaxable, 103072) - 69166) * 0.48;
    }
    if (regularTaxable > 103072) {
      regTax += (regularTaxable - 103072) * 0.5;
    }

    const bonusSv = socialSecurityAnnual * (2 / 14);
    const bonusTax = Math.max(0, bonusGross - bonusSv - 620) * 0.06;
    const incomeTaxAnnual = Math.round(Math.max(0, regTax + bonusTax));
    const netAnnual = Math.max(0, grossAnnual - socialSecurityAnnual - incomeTaxAnnual);

    return {
      grossAnnual,
      grossMonthly: Math.round(grossAnnual / 12),
      incomeTaxAnnual,
      socialSecurityAnnual,
      netAnnual,
      netMonthly: Math.round(netAnnual / 12),
      effectiveDeductionPct: Math.round(((grossAnnual - netAnnual) / grossAnnual) * 100),
    };
  }

  // Germany (DE 2026)
  // Social security ceilings (Beitragsbemessungsgrenzen approx. 2026):
  // KV + PV ceiling ~66,150 € (employee share ~8.55% KV incl. Zusatzbeitrag + ~2.0% PV = ~10.55%)
  // RV + AV ceiling ~96,600 € (employee share 9.3% RV + 1.3% AV = 10.6%)
  let socialSecurityAnnual = 0;
  if (isWorkingStudent) {
    // Werkstudentenprivileg: 9.3% RV + fixed student KV/PV (~145 €/mo ≈ 1,740 €/yr if >25 or non-family insured; keep clean ~9.3% RV on payroll)
    socialSecurityAnnual = Math.round(Math.min(grossAnnual, 96600) * 0.093);
  } else {
    const kvPvShare = Math.min(grossAnnual, 66150) * 0.106;
    const rvAvShare = Math.min(grossAnnual, 96600) * 0.106;
    socialSecurityAnnual = Math.round(kvPvShare + rvAvShare);
  }

  // Deductible expenses (Werbungskostenpauschale 1,230 € + ~88% of social contributions)
  const allowanceMultiplier = taxClass === 3 ? 2 : taxClass === 5 ? 0.15 : 1;
  const extraSingleParent = taxClass === 2 ? 4260 : 0;
  const baseAllowance = 12096 * allowanceMultiplier + extraSingleParent;
  const taxable = Math.max(
    0,
    grossAnnual - 1230 - socialSecurityAnnual * 0.88,
  );

  // Compute German progressive ESt (with Splittingtarif for Steuerklasse III)
  const computeSingleEst = (zvE: number): number => {
    if (zvE <= 12096) return 0;
    if (zvE <= 17443) {
      const y = (zvE - 12096) / 10000;
      return (932.3 * y + 1400) * y;
    }
    if (zvE <= 68480) {
      const z = (zvE - 17443) / 10000;
      return (176.64 * z + 2397) * z + 1015.13;
    }
    if (zvE <= 277825) {
      return 0.42 * zvE - 10911.92;
    }
    return 0.45 * zvE - 19246.67;
  };

  let est = 0;
  if (taxClass === 3) {
    est = 2 * computeSingleEst((taxable - extraSingleParent) / 2);
  } else if (taxClass === 5) {
    // Class V has no Grundfreibetrag -> higher withholding
    est = computeSingleEst(taxable + 12096) - computeSingleEst(12096);
  } else {
    const adjusted = Math.max(0, taxable - (baseAllowance - 12096));
    est = computeSingleEst(adjusted);
  }

  const church = churchTax ? est * 0.09 : 0;
  const soli = est > 19950 * (taxClass === 3 ? 2 : 1) ? est * 0.055 : 0;
  const incomeTaxAnnual = Math.round(Math.max(0, est + church + soli));
  const netAnnual = Math.max(0, grossAnnual - socialSecurityAnnual - incomeTaxAnnual);

  return {
    grossAnnual,
    grossMonthly: Math.round(grossAnnual / 12),
    incomeTaxAnnual,
    socialSecurityAnnual,
    netAnnual,
    netMonthly: Math.round(netAnnual / 12),
    effectiveDeductionPct: Math.round(((grossAnnual - netAnnual) / grossAnnual) * 100),
  };
}
