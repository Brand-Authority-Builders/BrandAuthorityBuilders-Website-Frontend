export function StatusBadge({ status }) {
  const map = {
    FINISHED: 'bg-green-100 text-green-700',
    IN_PROGRESS: 'bg-blue-100 text-blue-700',
    CREATED: 'bg-gray-100 text-gray-600',
    FAILED: 'bg-red-100 text-red-700',
    CREDITS_INSUFFICIENT: 'bg-orange-100 text-orange-700',
    RATE_LIMIT: 'bg-yellow-100 text-yellow-700',
    UNKNOWN: 'bg-gray-100 text-gray-500',
    CANCELED: 'bg-gray-100 text-gray-500',
  }
  const cls = map[status] || 'bg-gray-100 text-gray-500'
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {status ? status.replace(/_/g, ' ') : '—'}
    </span>
  )
}
