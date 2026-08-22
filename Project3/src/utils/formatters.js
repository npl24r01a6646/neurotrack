// NEUROTRACK - Formatting & Clinical Calculation Utilities

export function formatVolume(val) {
  if (val === undefined || val === null) return '—';
  return `${Number(val).toFixed(1)} cm³`;
}

export function formatDiameter(val) {
  if (val === undefined || val === null) return '—';
  return `${Number(val).toFixed(1)} cm`;
}

export function formatPercentDelta(val) {
  if (val === undefined || val === null) return '—';
  const num = Number(val);
  if (num > 0) return `↑ +${num.toFixed(1)}%`;
  if (num < 0) return `↓ ${Math.abs(num).toFixed(1)}%`;
  return `0.0% (Stable)`;
}

export function getDeltaBadgeClass(val) {
  const num = Number(val);
  if (num < 0) {
    // Reduction in tumor size = favorable / green
    return 'bg-success-50 text-success-600 border border-success-100';
  } else if (num > 5) {
    // Increase in tumor size = adverse / red
    return 'bg-critical-50 text-critical-600 border border-critical-100';
  } else {
    // Stable / mild
    return 'bg-brand-50 text-brand-600 border border-brand-100';
  }
}

export function getPriorityBadge(priority) {
  switch (priority) {
    case 'red':
      return {
        bg: 'bg-critical-50',
        text: 'text-critical-600',
        border: 'border-critical-200',
        label: 'Major Change Detected',
        dot: 'bg-critical-500'
      };
    case 'amber':
      return {
        bg: 'bg-warning-50',
        text: 'text-warning-600',
        border: 'border-warning-200',
        label: 'Attention Required',
        dot: 'bg-warning-500'
      };
    case 'green':
    default:
      return {
        bg: 'bg-success-50',
        text: 'text-success-600',
        border: 'border-success-200',
        label: 'No Major Change',
        dot: 'bg-success-500'
      };
  }
}
