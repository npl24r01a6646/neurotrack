// NEUROTRACK - Toast Notification Utility

export function showToast(message, type = 'success', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const typeStyles = {
    success: 'bg-darkSidebar text-white border-l-4 border-success-500',
    error: 'bg-darkSidebar text-white border-l-4 border-critical-500',
    warning: 'bg-darkSidebar text-white border-l-4 border-warning-500',
    info: 'bg-darkSidebar text-white border-l-4 border-brand-500'
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  toast.className = `${typeStyles[type] || typeStyles.info} px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-3 pointer-events-auto transform translate-y-4 opacity-0 transition-all duration-300 max-w-md`;
  toast.innerHTML = `
    <span class="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">${icons[type]}</span>
    <span class="flex-grow">${message}</span>
  `;

  container.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  }, 10);

  // Auto-remove
  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, duration);
}
