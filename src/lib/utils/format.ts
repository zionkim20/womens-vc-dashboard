export function formatGBP(pence: number): string {
  const pounds = pence / 100;
  if (pounds >= 1_000_000_000) {
    return `£${(pounds / 1_000_000_000).toFixed(1)}B`;
  }
  if (pounds >= 1_000_000) {
    return `£${(pounds / 1_000_000).toFixed(1)}M`;
  }
  if (pounds >= 1_000) {
    return `£${(pounds / 1_000).toFixed(0)}K`;
  }
  return `£${pounds.toFixed(0)}`;
}

export function formatGBPFull(pence: number): string {
  const pounds = pence / 100;
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(pounds);
}

export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-GB').format(value);
}
