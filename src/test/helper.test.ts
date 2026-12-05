import { describe, expect, it } from 'vitest';
import { calculateEMI, formatINR, generateChartsData } from '../utils/helper';

describe('calculateEMI', () => {
  it('calculates monthly EMI, total payment, and 0 ending balance', () => {
    const result = calculateEMI(20000, 7.92, 108);

    expect(result.details.length).toBe(108);
    expect(result.summary.emi).toBe(260);
    expect(result.summary.totalPayment).toBe(
      20000 + result.summary.totalInterest,
    );
    expect(result.details[result.details.length - 1].balance).toBe(0);
  });

  it('handles 0% interest rate', () => {
    const result = calculateEMI(12000, 0, 12);

    expect(result.summary).toEqual({
      emi: 1000,
      totalInterest: 0,
      totalPayment: 12000,
    });
    expect(result.details[11].balance).toBe(0);
  });

  it('returns empty schedule for invalid inputs', () => {
    expect(calculateEMI(0, 8, 12).details).toEqual([]);
    expect(calculateEMI(10000, 8, 0).details).toEqual([]);
    expect(calculateEMI(10000, -5, 12).details).toEqual([]);
  });
});

describe('generateChartsData', () => {
  it('creates chart series and principal vs interest percentages', () => {
    const { summary, details } = calculateEMI(100000, 10, 12);
    const charts = generateChartsData(summary, details);

    expect(charts.principalVsInterestData.length).toBe(12);
    expect(charts.outstanding.length).toBe(12);
    expect(charts.paymentBreakdown.length).toBe(2);
    expect(
      charts.paymentBreakdown[0].percentage + charts.paymentBreakdown[1].percentage,
    ).toBe(100);
  });
});

describe('formatINR', () => {
  it('formats currency in Indian numbering format', () => {
    expect(formatINR(150000)).toContain('1,50,000');
  });
});
