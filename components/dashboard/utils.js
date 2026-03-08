export function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function getEmails(e) {
  if (e.emails?.length > 0) return e.emails.map((x) => x.email || x).join(', ')
  if (e.result?.email) return e.result.email
  return '—'
}

export function getPhones(e) {
  if (e.phones?.length > 0) return e.phones.map((x) => x.number || x).join(', ')
  if (e.result?.phone) return e.result.phone
  return '—'
}

export function getProfileName(e) {
  if (e.result?.fullName) return e.result.fullName
  if (e.profile?.name) return e.profile.name
  return '—'
}

export function getLinkedInUrl(e) {
  return e.profile?.url || e.profile?.profileUrl || null
}

export function exportBulkRunToCSV(profiles, enrichType) {
  const showEmail = enrichType === 'email' || enrichType === 'both'
  const showPhone = enrichType === 'phone' || enrichType === 'both'
  const headers = [
    'Name', 'LinkedIn URL', 'Company', 'Location',
    ...(showEmail ? ['Email(s)'] : []),
    ...(showPhone ? ['Phone(s)'] : []),
  ]
  const rows = profiles.map((p) => {
    const name = p.full_name || [p.first_name, p.last_name].filter(Boolean).join(' ') || '—'
    const emails = p.emails?.length > 0 ? p.emails.map((x) => x.email || x).join(', ') : '—'
    const phones = p.phones?.length > 0 ? p.phones.map((x) => x.number || x).join(', ') : '—'
    return [
      name,
      p.profile_url || '—',
      p.current_company || '—',
      p.location || '—',
      ...(showEmail ? [emails] : []),
      ...(showPhone ? [phones] : []),
    ]
  })
  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `bab-bulk-run-${new Date().toISOString().split('T')[0]}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export function exportToCSV(enrichments) {
  const headers = ['Name', 'LinkedIn URL', 'Type', 'Status', 'Email(s)', 'Phone(s)', 'Date']
  const rows = enrichments.map((e) => [
    getProfileName(e),
    getLinkedInUrl(e) || '',
    e.type || '',
    e.status || '',
    getEmails(e),
    getPhones(e),
    formatDate(e.created_at || e.completed_at),
  ])
  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `bab-profiles-${new Date().toISOString().split('T')[0]}.csv`
  a.click()
  URL.revokeObjectURL(url)
}
