/**
 * Format large numbers with comma separators.
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('en-US');
}

/**
 * Format a percentage value.
 */
export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

/**
 * Format a confidence score (0-1) as a percentage string.
 */
export function formatConfidence(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

/**
 * Get the color class for a traffic signal.
 */
export function getSignalColor(state: 'red' | 'yellow' | 'green'): string {
  const colors: Record<string, string> = {
    red: 'bg-traffic-red',
    yellow: 'bg-traffic-amber',
    green: 'bg-traffic-green',
  };
  return colors[state] ?? 'bg-text-muted';
}

/**
 * Get a human-readable density label.
 */
export function getDensityLabel(density: number): string {
  if (density >= 85) return 'Critical';
  if (density >= 70) return 'High';
  if (density >= 45) return 'Moderate';
  return 'Low';
}

/**
 * Get color for density level.
 */
export function getDensityColor(density: number): string {
  if (density >= 85) return 'text-traffic-red';
  if (density >= 70) return 'text-traffic-amber';
  if (density >= 45) return 'text-cyan';
  return 'text-traffic-green';
}
