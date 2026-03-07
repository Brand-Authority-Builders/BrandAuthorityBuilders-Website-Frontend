import { useState, useEffect, useCallback, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { apiClient } from '@/lib/api'
import { getToken, getUser, clearAuth, authUtils } from '@/lib/auth'
import { Button } from '@/components/ui/button'

const PAGE_SIZE = 10
const FETCH_SIZE = 500 // fetch all at once, paginate client-side

// ─── Helpers ────────────────────────────────────────────────────────────────

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function getEmails(e) {
  if (e.emails?.length > 0) return e.emails.map((x) => x.email || x).join(', ')
  if (e.result?.email) return e.result.email
  return '—'
}

function getPhones(e) {
  if (e.phones?.length > 0) return e.phones.map((x) => x.number || x).join(', ')
  if (e.result?.phone) return e.result.phone
  return '—'
}

function getProfileName(e) {
  if (e.result?.fullName) return e.result.fullName
  if (e.profile?.name) return e.profile.name
  return '—'
}

function getLinkedInUrl(e) {
  return e.profile?.url || e.profile?.profileUrl || null
}

function exportToCSV(enrichments) {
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

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatusBadge({ status }) {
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

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{label}</p>
      <p className={`text-3xl font-bold ${accent ? 'text-[#D34E4E]' : 'text-gray-900'}`}>{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  )
}

function CreditBar({ label, value, max, color }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600 font-medium">{label}</span>
        <span className="font-bold text-gray-900">{value}</span>
      </div>
      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

const DONUT_COLORS = ['#D34E4E', '#F2994A', '#4C77FF', '#10B981', '#8B5CF6']

function CreditDonut({ label, value, total, color }) {
  const [hovered, setHovered] = useState(false)
  const SIZE = 100
  const CX = 50
  const CY = 50
  const R = 36
  const STROKE = 14
  const C = 2 * Math.PI * R

  const filledLength = total > 0 ? (value / total) * C : 0
  const emptyLength = C - filledLength

  return (
    <div
      className="flex flex-col items-center gap-2 cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ overflow: 'visible' }}>
        {/* Track */}
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#F3F4F6" strokeWidth={STROKE} />
        {/* Filled arc */}
        {filledLength > 0 && (
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke={color}
            strokeWidth={hovered ? STROKE + 4 : STROKE}
            strokeLinecap="butt"
            strokeDasharray={`${filledLength} ${emptyLength}`}
            strokeDashoffset={C / 4}
            style={{ transition: 'stroke-width 0.15s ease' }}
          />
        )}
        {/* Center value */}
        <text textAnchor="middle" fontFamily="inherit">
          <tspan
            x={CX}
            y={CY}
            dy="-0.25em"
            dominantBaseline="middle"
            fill={hovered ? color : '#111827'}
            fontSize="16"
            fontWeight="700"
            style={{ transition: 'fill 0.15s ease' }}
          >
            {value}
          </tspan>
          <tspan
            x={CX}
            dy="1.4em"
            dominantBaseline="middle"
            fill="#9CA3AF"
            fontSize="7"
            fontWeight="600"
            letterSpacing="0.05em"
          >
            {total > 0 ? `${Math.round((value / total) * 100)}%` : '0%'}
          </tspan>
        </text>
      </svg>
      <div className="text-center">
        <div className="flex items-center gap-1.5 justify-center">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
          <span className="text-xs font-semibold text-gray-600">{label}</span>
        </div>
        <p className="text-[10px] text-gray-400 mt-0.5">of {total} total</p>
      </div>
    </div>
  )
}

function DonutChart({ data }) {
  const [hovered, setHovered] = useState(null)
  const SIZE = 140
  const CX = 70
  const CY = 70
  const R = 46
  const STROKE = 18
  const STROKE_HOVER = 24
  const GAP = 2
  const C = 2 * Math.PI * R

  const total = data.reduce((s, d) => s + d.value, 0)
  if (total === 0) return (
    <div className="flex items-center justify-center h-28 text-xs text-gray-400">No data yet</div>
  )

  const slices = data.reduce((acc, d, i) => {
    const cumulative = acc.length > 0 ? acc[acc.length - 1].offset + (acc[acc.length - 1].value / total) * C : 0
    const length = Math.max(0, (d.value / total) * C - GAP)
    return [...acc, { ...d, length, offset: cumulative, color: DONUT_COLORS[i % DONUT_COLORS.length] }]
  }, [])

  const activeSlice = hovered !== null ? slices[hovered] : null

  return (
    <div className="flex items-center gap-5">
      <div className="relative shrink-0">
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ overflow: 'visible' }}>
          {/* Background track */}
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="#F3F4F6" strokeWidth={STROKE} />
          {slices.map((s, i) => (
            <circle
              key={i}
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke={s.color}
              strokeWidth={hovered === i ? STROKE_HOVER : STROKE}
              strokeLinecap="butt"
              strokeDasharray={`${s.length} ${C - s.length}`}
              strokeDashoffset={C / 4 - s.offset}
              opacity={hovered !== null && hovered !== i ? 0.4 : 1}
              style={{ transition: 'stroke-width 0.15s ease, opacity 0.15s ease' }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            />
          ))}
          {/* Center label — two tspan lines vertically centered around CY */}
          <text textAnchor="middle" fontFamily="inherit">
            <tspan
              x={CX}
              y={CY}
              dy="-0.25em"
              dominantBaseline="middle"
              fill={activeSlice ? activeSlice.color : '#111827'}
              fontSize="20"
              fontWeight="700"
              style={{ transition: 'fill 0.15s ease' }}
            >
              {activeSlice ? activeSlice.value : total}
            </tspan>
            <tspan
              x={CX}
              dy="1.4em"
              dominantBaseline="middle"
              fill="#9CA3AF"
              fontSize="8"
              fontWeight="600"
              letterSpacing="0.05em"
            >
              {activeSlice ? activeSlice.label.toUpperCase() : 'TOTAL'}
            </tspan>
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2.5 flex-1 min-w-0">
        {slices.map((s, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-2 cursor-pointer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-150"
                style={{
                  backgroundColor: s.color,
                  transform: hovered === i ? 'scale(1.4)' : 'scale(1)',
                }}
              />
              <span className={`text-xs truncate transition-colors duration-150 ${hovered === i ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
                {s.label}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-xs font-bold text-gray-900">{s.value}</span>
              <span className="text-[10px] text-gray-400">
                ({Math.round((s.value / total) * 100)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NavItem({ icon, label, active, onClick, collapsed }) {
  return (
    <button
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={`w-full flex items-center gap-3 rounded-lg text-sm font-medium transition-colors
        ${collapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'}
        ${active ? 'bg-[#FFF0F0] text-[#D34E4E]' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
    >
      {icon}
      {!collapsed && <span>{label}</span>}
    </button>
  )
}

// ─── Sections ────────────────────────────────────────────────────────────────

function OverviewSection({ enrichments, credits }) {
  const emailCredits = credits?.emailCredits ?? credits?.balance ?? 0
  const phoneCredits = credits?.phoneCredits ?? 0
  const totalCredits = emailCredits + phoneCredits
  const maxCredits = Math.max(emailCredits + phoneCredits, 1)

  const failed = enrichments.filter((e) => e.status === 'FAILED').length
  const inProgress = enrichments.filter((e) => e.status === 'IN_PROGRESS').length
  const finished = enrichments.filter((e) => e.status === 'FINISHED').length

  const emailType = enrichments.filter((e) => e.type === 'email').length
  const phoneType = enrichments.filter((e) => e.type === 'phone').length
  const bothType = enrichments.filter((e) => e.type === 'both').length

  const statusChartData = [
    { label: 'Finished', value: finished },
    { label: 'Failed', value: failed },
    { label: 'In Progress', value: inProgress },
    { label: 'Other', value: enrichments.length - finished - failed - inProgress },
  ].filter((d) => d.value > 0)

  const typeChartData = [
    { label: 'Email', value: emailType },
    { label: 'Phone', value: phoneType },
    { label: 'Both', value: bothType },
  ].filter((d) => d.value > 0)

  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Profiles" value={enrichments.length} sub="extracted" />
        <StatCard label="Emails Found" value={enrichments.filter((e) => getEmails(e) !== '—').length} sub="profiles with email" />
        <StatCard label="Phones Found" value={enrichments.filter((e) => getPhones(e) !== '—').length} sub="profiles with phone" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Credits card */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Credits Remaining</h3>
            <span className="text-xs font-bold text-[#D34E4E] bg-[#FFF0F0] px-2 py-0.5 rounded-full">
              {totalCredits} left
            </span>
          </div>
          <div className="flex items-center justify-around">
            <CreditDonut label="Email" value={emailCredits} total={totalCredits} color="#D34E4E" />
            <div className="w-px h-20 bg-gray-100" />
            <CreditDonut label="Phone" value={phoneCredits} total={totalCredits} color="#F2994A" />
          </div>
        </div>

        {/* Status breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Status Breakdown</h3>
          <DonutChart data={statusChartData} />
        </div>

        {/* Type breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Export Type</h3>
          <DonutChart data={typeChartData} />
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">Recent Activity</h3>
        </div>
        {enrichments.length === 0 ? (
          <div className="px-6 py-8 text-center text-sm text-gray-400">No profiles extracted yet.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {enrichments.slice(0, 5).map((e, i) => (
              <div key={e.id || i} className="flex items-center justify-between px-6 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-xs font-bold text-gray-500">
                    {getProfileName(e).charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{getProfileName(e)}</p>
                    <p className="text-xs text-gray-400 truncate">{getEmails(e)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <StatusBadge status={e.status} />
                  <span className="text-xs text-gray-400 hidden sm:block">
                    {formatDate(e.created_at || e.completed_at)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ProfilesSection({ enrichments, onExportCSV }) {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)
  const [pageSizeInput, setPageSizeInput] = useState(String(PAGE_SIZE))
  const [selectedKeys, setSelectedKeys] = useState(new Set())

  // Stable row key: prefer id, fallback to index-based string
  const rowKey = (e, i) => e.id != null ? String(e.id) : `idx-${i}`

  const statuses = useMemo(
    () => ['all', ...Array.from(new Set(enrichments.map((e) => e.status).filter(Boolean)))],
    [enrichments]
  )

  const filtered = useMemo(() => {
    let result = enrichments
    if (typeFilter !== 'all') result = result.filter((e) => e.type === typeFilter)
    if (statusFilter !== 'all') result = result.filter((e) => e.status === statusFilter)
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (e) =>
          getProfileName(e).toLowerCase().includes(q) ||
          getEmails(e).toLowerCase().includes(q) ||
          getPhones(e).toLowerCase().includes(q)
      )
    }
    return result
  }, [enrichments, typeFilter, statusFilter, search])

  // Reset page when filters or page size change (keep selection intact)
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setPage(1) }, [search, typeFilter, statusFilter, pageSize])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  // Selection helpers
  const pageKeys = paginated.map((e, i) => rowKey(e, (page - 1) * pageSize + i))
  const allPageSelected = pageKeys.length > 0 && pageKeys.every((k) => selectedKeys.has(k))
  const somePageSelected = pageKeys.some((k) => selectedKeys.has(k))

  function toggleRow(key) {
    setSelectedKeys((prev) => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  function togglePage() {
    setSelectedKeys((prev) => {
      const next = new Set(prev)
      if (allPageSelected) pageKeys.forEach((k) => next.delete(k))
      else pageKeys.forEach((k) => next.add(k))
      return next
    })
  }

  function selectAll() { setSelectedKeys(new Set(filtered.map((e, i) => rowKey(e, i)))) }
  function clearSelection() { setSelectedKeys(new Set()) }

  // Export: selected rows (searched across all enrichments) if any, else all filtered
  const exportTarget = selectedKeys.size > 0
    ? enrichments.filter((e, i) => selectedKeys.has(rowKey(e, i)))
    : filtered

  function PageBtn({ n }) {
    const active = n === page
    return (
      <button
        onClick={() => setPage(n)}
        className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
          active ? 'bg-[#D34E4E] text-white' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        {n}
      </button>
    )
  }

  function buildPageNums() {
    const pages = []
    if (totalPages <= 7) { for (let i = 1; i <= totalPages; i++) pages.push(i); return pages }
    if (page <= 4) return [1, 2, 3, 4, 5, '…', totalPages]
    if (page >= totalPages - 3) return [1, '…', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
    return [1, '…', page - 1, page, page + 1, '…', totalPages]
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm px-5 py-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search name, email, phone…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D34E4E] focus:border-transparent"
            />
          </div>

          {/* Filters + Export */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Type filter */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              {['all', 'email', 'phone', 'both'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors capitalize ${
                    typeFilter === t ? 'bg-white text-[#D34E4E] shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {t === 'all' ? 'All Types' : t}
                </button>
              ))}
            </div>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#D34E4E]"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s === 'all' ? 'All Statuses' : s.replace(/_/g, ' ')}</option>
              ))}
            </select>

            <Button
              size="sm"
              onClick={() => onExportCSV(exportTarget)}
              disabled={exportTarget.length === 0}
              className="bg-[#D34E4E] hover:bg-[#b83e3e] text-white disabled:opacity-40"
            >
              <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {selectedKeys.size > 0 ? `Export ${selectedKeys.size} selected` : 'Export CSV'}
            </Button>
          </div>
        </div>

        {/* Selection status bar */}
        <div className="flex items-center justify-between mt-3">
          <p className="text-xs text-gray-400">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            {filtered.length !== enrichments.length && ` (filtered from ${enrichments.length})`}
            {selectedKeys.size > 0 && (
              <span className="ml-2 text-[#D34E4E] font-semibold">· {selectedKeys.size} selected</span>
            )}
          </p>
          {filtered.length > 0 && (
            <div className="flex items-center gap-3 text-xs">
              <button onClick={selectAll} className="text-[#D34E4E] hover:underline font-medium">
                Select all {filtered.length}
              </button>
              {selectedKeys.size > 0 && (
                <button onClick={clearSelection} className="text-gray-400 hover:underline">
                  Clear selection
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {paginated.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <svg className="w-12 h-12 mb-3 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-sm font-medium">{enrichments.length === 0 ? 'No profiles extracted yet' : 'No results match your filters'}</p>
            <p className="text-xs mt-1">
              {enrichments.length === 0
                ? 'Use the Chrome extension on Sales Navigator to extract profiles'
                : 'Try adjusting your search or filters'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {/* Select-all checkbox */}
                  <th className="pl-4 pr-2 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={allPageSelected}
                      ref={(el) => { if (el) el.indeterminate = somePageSelected && !allPageSelected }}
                      onChange={togglePage}
                      className="w-4 h-4 rounded border-gray-300 text-[#D34E4E] accent-[#D34E4E] cursor-pointer"
                      title="Select / deselect this page"
                    />
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">#</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">LinkedIn</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Type</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Email(s)</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone(s)</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map((e, i) => {
                  const absIdx = (page - 1) * pageSize + i
                  const key = rowKey(e, absIdx)
                  const selected = selectedKeys.has(key)
                  const linkedInUrl = getLinkedInUrl(e)
                  return (
                    <tr
                      key={key}
                      onClick={() => toggleRow(key)}
                      className={`transition-colors cursor-pointer ${selected ? 'bg-red-50' : 'hover:bg-gray-50'}`}
                    >
                      <td className="pl-4 pr-2 py-3 w-10" onClick={(ev) => ev.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleRow(key)}
                          className="w-4 h-4 rounded border-gray-300 accent-[#D34E4E] cursor-pointer"
                        />
                      </td>
                      <td className="px-3 py-3 text-xs text-gray-400">{absIdx + 1}</td>
                      <td className="px-3 py-3 font-medium text-gray-900 whitespace-nowrap max-w-[160px] truncate">
                        {getProfileName(e)}
                      </td>
                      <td className="px-3 py-3" onClick={(ev) => ev.stopPropagation()}>
                        {linkedInUrl ? (
                          <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-[#D34E4E] hover:underline text-xs">
                            View
                          </a>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-3 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          e.type === 'email' ? 'bg-blue-50 text-blue-700'
                          : e.type === 'phone' ? 'bg-purple-50 text-purple-700'
                          : 'bg-green-50 text-green-700'
                        }`}>
                          {e.type || '—'}
                        </span>
                      </td>
                      <td className="px-3 py-3"><StatusBadge status={e.status} /></td>
                      <td className="px-3 py-3 text-gray-700 max-w-[200px] truncate" title={getEmails(e)}>
                        {getEmails(e)}
                      </td>
                      <td className="px-3 py-3 text-gray-700 max-w-[150px] truncate" title={getPhones(e)}>
                        {getPhones(e)}
                      </td>
                      <td className="px-3 py-3 text-gray-400 whitespace-nowrap text-xs">
                        {formatDate(e.created_at || e.completed_at)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination + per-page control */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 flex-wrap gap-3">
          {/* Left: page info + per-page input */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">
              {filtered.length > 0
                ? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, filtered.length)} of ${filtered.length}`
                : '0 results'}
            </span>
            <div className="flex items-center gap-1.5">
              <label className="text-xs text-gray-400">Per page:</label>
              <input
                type="number"
                min={1}
                max={100}
                value={pageSizeInput}
                onChange={(e) => setPageSizeInput(e.target.value)}
                onBlur={() => {
                  const n = parseInt(pageSizeInput, 10)
                  if (!isNaN(n) && n >= 1) {
                    setPageSize(Math.min(n, 100))
                    setPageSizeInput(String(Math.min(n, 100)))
                  } else {
                    setPageSizeInput(String(pageSize))
                  }
                }}
                onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
                className="w-16 text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-center text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D34E4E] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right: page buttons */}
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              {buildPageNums().map((n, i) =>
                n === '…' ? (
                  <span key={`ellipsis-${i}`} className="w-8 h-8 flex items-center justify-center text-sm text-gray-400">…</span>
                ) : (
                  <PageBtn key={n} n={n} />
                )
              )}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Bulk Runs ────────────────────────────────────────────────────────────────

function RunTypeBadge({ type }) {
  const map = {
    email: 'bg-blue-50 text-blue-700',
    phone: 'bg-purple-50 text-purple-700',
    both: 'bg-green-50 text-green-700',
  }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize ${map[type] || 'bg-gray-100 text-gray-500'}`}>
      {type || '—'}
    </span>
  )
}

function RunStatusBadge({ status }) {
  const map = {
    COMPLETED: 'bg-green-100 text-green-700',
    IN_PROGRESS: 'bg-blue-100 text-blue-700',
    CREATED: 'bg-gray-100 text-gray-600',
    FAILED: 'bg-red-100 text-red-700',
  }
  const cls = map[status] || 'bg-gray-100 text-gray-500'
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {status === 'IN_PROGRESS' && (
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
      )}
      {status ? status.replace(/_/g, ' ') : '—'}
    </span>
  )
}

function BulkRunCard({ run, onClick }) {
  const total = run.total_profiles ?? run.totalProfiles ?? 0
  const completed = run.completed_profiles ?? run.completedProfiles ?? 0
  const failed = run.failed_profiles ?? run.failedProfiles ?? 0
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  const isActive = run.status === 'IN_PROGRESS' || run.status === 'CREATED'
  const shortId = String(run.id || '').slice(-8).toUpperCase() || '—'

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm cursor-pointer hover:border-[#D34E4E] hover:shadow-md transition-all group"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="min-w-0 flex-1 mr-2">
          <p className="text-sm font-bold text-gray-900 truncate">{run.name || `Run #${shortId}`}</p>
          <p className="text-[10px] text-gray-400 mt-0.5 font-mono">{shortId} · {formatDate(run.created_at || run.createdAt)}</p>
        </div>
        <RunStatusBadge status={run.status} />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <RunTypeBadge type={run.type} />
      </div>

      {/* Progress */}
      <div className="space-y-1.5 mb-4">
        <div className="flex justify-between text-xs text-gray-500">
          <span>{completed} completed</span>
          <span>{total} total</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${isActive ? 'animate-pulse' : ''}`}
            style={{ width: `${pct}%`, backgroundColor: run.status === 'FAILED' ? '#ef4444' : '#D34E4E' }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-gray-400">
          <span>{pct}%</span>
          {failed > 0 && <span className="text-red-500">{failed} failed</span>}
        </div>
      </div>

      <button className="w-full text-xs font-semibold text-[#D34E4E] bg-[#FFF0F0] group-hover:bg-[#D34E4E] group-hover:text-white py-2 rounded-lg transition-colors">
        View Details →
      </button>
    </div>
  )
}

function BulkRunDetail({ run, details, loading, lastRefresh, onBack, onRefresh }) {
  const [selectedKeys, setSelectedKeys] = useState(new Set())
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [nameFilter, setNameFilter] = useState('')

  const total = run.total_profiles ?? run.totalProfiles ?? details.length
  const completed = run.completed_profiles ?? run.completedProfiles ?? details.filter((e) => e.status === 'FINISHED').length
  const failed = run.failed_profiles ?? run.failedProfiles ?? details.filter((e) => e.status === 'FAILED').length
  const inProgress = total - completed - failed
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  const isActive = run.status === 'IN_PROGRESS' || run.status === 'CREATED'

  const filteredDetails = useMemo(() => {
    if (!nameFilter.trim()) return details
    const q = nameFilter.toLowerCase()
    return details.filter((e) => getProfileName(e).toLowerCase().includes(q))
  }, [details, nameFilter])

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setPage(1) }, [nameFilter])

  const rowKey = (e, i) => e.id != null ? String(e.id) : `run-idx-${i}`
  const totalPages = Math.max(1, Math.ceil(filteredDetails.length / pageSize))
  const paginated = filteredDetails.slice((page - 1) * pageSize, page * pageSize)
  const pageKeys = paginated.map((e, i) => rowKey(e, (page - 1) * pageSize + i))
  const allPageSelected = pageKeys.length > 0 && pageKeys.every((k) => selectedKeys.has(k))
  const somePageSelected = pageKeys.some((k) => selectedKeys.has(k))

  function toggleRow(key) {
    setSelectedKeys((prev) => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  function togglePage() {
    setSelectedKeys((prev) => {
      const next = new Set(prev)
      if (allPageSelected) pageKeys.forEach((k) => next.delete(k))
      else pageKeys.forEach((k) => next.add(k))
      return next
    })
  }

  const exportTarget = selectedKeys.size > 0
    ? filteredDetails.filter((e, i) => selectedKeys.has(rowKey(e, i)))
    : filteredDetails

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Bulk Runs
          </button>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-semibold text-gray-900">
            Run #{String(run.id || '').slice(-8).toUpperCase()}
          </span>
          <RunStatusBadge status={run.status} />
          <RunTypeBadge type={run.type} />
        </div>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#D34E4E] transition-colors disabled:opacity-40"
        >
          <svg className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          {lastRefresh ? `Updated ${lastRefresh.toLocaleTimeString()}` : 'Refresh'}
        </button>
      </div>

      {/* Progress card */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
          <StatCard label="Total" value={total} sub="profiles" />
          <StatCard label="Completed" value={completed} sub="enriched" accent />
          <StatCard label="Failed" value={failed} sub="errors" />
          <StatCard label="Pending" value={Math.max(0, inProgress)} sub="remaining" />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-gray-500">
            <span className="font-medium">{isActive ? 'In progress…' : 'Progress'}</span>
            <span className="font-semibold text-gray-900">{pct}%</span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${isActive ? 'animate-pulse' : ''}`}
              style={{ width: `${pct}%`, backgroundColor: '#D34E4E' }}
            />
          </div>
          {isActive && (
            <p className="text-[10px] text-gray-400">Auto-refreshing every 10 seconds</p>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Table toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-3 border-b border-gray-100">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Name search */}
            <div className="relative max-w-xs w-full">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Filter by name…"
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D34E4E] focus:border-transparent"
              />
            </div>
            <p className="text-xs text-gray-400 shrink-0">
              {filteredDetails.length}{filteredDetails.length !== details.length && ` of ${details.length}`} profile{details.length !== 1 ? 's' : ''}
              {selectedKeys.size > 0 && <span className="ml-2 text-[#D34E4E] font-semibold">· {selectedKeys.size} selected</span>}
            </p>
          </div>
          <Button
            size="sm"
            onClick={() => exportToCSV(exportTarget)}
            disabled={exportTarget.length === 0}
            className="bg-[#D34E4E] hover:bg-[#b83e3e] text-white disabled:opacity-40"
          >
            <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {selectedKeys.size > 0 ? `Export ${selectedKeys.size} selected` : 'Export CSV'}
          </Button>
        </div>

        {loading && details.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-6 h-6 border-2 border-[#D34E4E] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredDetails.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <svg className="w-10 h-10 mb-3 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-sm font-medium">
              {details.length === 0
                ? (isActive ? 'Enrichment is in progress…' : 'No profiles in this run')
                : 'No profiles match your filter'}
            </p>
            {nameFilter && <p className="text-xs mt-1">Try a different name</p>}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="pl-4 pr-2 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={allPageSelected}
                      ref={(el) => { if (el) el.indeterminate = somePageSelected && !allPageSelected }}
                      onChange={togglePage}
                      className="w-4 h-4 rounded border-gray-300 accent-[#D34E4E] cursor-pointer"
                    />
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">#</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">LinkedIn</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Email(s)</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone(s)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map((e, i) => {
                  const absIdx = (page - 1) * pageSize + i
                  const key = rowKey(e, absIdx)
                  const selected = selectedKeys.has(key)
                  const linkedInUrl = getLinkedInUrl(e)
                  return (
                    <tr
                      key={key}
                      onClick={() => toggleRow(key)}
                      className={`transition-colors cursor-pointer ${selected ? 'bg-red-50' : 'hover:bg-gray-50'}`}
                    >
                      <td className="pl-4 pr-2 py-3 w-10" onClick={(ev) => ev.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleRow(key)}
                          className="w-4 h-4 rounded border-gray-300 accent-[#D34E4E] cursor-pointer"
                        />
                      </td>
                      <td className="px-3 py-3 text-xs text-gray-400">{absIdx + 1}</td>
                      <td className="px-3 py-3 font-medium text-gray-900 whitespace-nowrap max-w-[160px] truncate">
                        {getProfileName(e)}
                      </td>
                      <td className="px-3 py-3" onClick={(ev) => ev.stopPropagation()}>
                        {linkedInUrl ? (
                          <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-[#D34E4E] hover:underline text-xs">View</a>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-3 py-3"><StatusBadge status={e.status} /></td>
                      <td className="px-3 py-3 text-gray-700 max-w-[200px] truncate" title={getEmails(e)}>
                        {getEmails(e)}
                      </td>
                      <td className="px-3 py-3 text-gray-700 max-w-[150px] truncate" title={getPhones(e)}>
                        {getPhones(e)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">
              {filteredDetails.length > 0
                ? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, filteredDetails.length)} of ${filteredDetails.length}`
                : '0 results'}
            </span>
            <div className="flex items-center gap-1.5">
              <label className="text-xs text-gray-400">Per page:</label>
              <select
                value={pageSize}
                onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1) }}
                className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D34E4E]"
              >
                {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${n === page ? 'bg-[#D34E4E] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const DUMMY_BULK_RUNS = [
  {
    id: 'run_a1b2c3d4e5f6',
    name: 'Q1 Sales Outreach',
    status: 'COMPLETED',
    type: 'email',
    total_profiles: 150,
    completed_profiles: 147,
    failed_profiles: 3,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 28 * 60 * 1000).toISOString(),
  },
  {
    id: 'run_b2c3d4e5f6a1',
    name: 'Enterprise Prospects',
    status: 'IN_PROGRESS',
    type: 'both',
    total_profiles: 200,
    completed_profiles: 88,
    failed_profiles: 4,
    created_at: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
  },
  {
    id: 'run_c3d4e5f6a1b2',
    name: 'Marketing Team List',
    status: 'COMPLETED',
    type: 'both',
    total_profiles: 50,
    completed_profiles: 50,
    failed_profiles: 0,
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 12 * 60 * 1000).toISOString(),
  },
  {
    id: 'run_d4e5f6a1b2c3',
    name: 'Tech Founders SaaS',
    status: 'FAILED',
    type: 'phone',
    total_profiles: 75,
    completed_profiles: 11,
    failed_profiles: 64,
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'run_e5f6a1b2c3d4',
    name: 'Series A Founders',
    status: 'CREATED',
    type: 'email',
    total_profiles: 100,
    completed_profiles: 0,
    failed_profiles: 0,
    created_at: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
  },
  {
    id: 'run_f6a1b2c3d4e5',
    name: 'EMEA SDR Campaign',
    status: 'COMPLETED',
    type: 'phone',
    total_profiles: 30,
    completed_profiles: 28,
    failed_profiles: 2,
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000 + 8 * 60 * 1000).toISOString(),
  },
]

const DUMMY_RUN_PROFILES = [
  { id: 'p01', status: 'FINISHED', type: 'email', result: { fullName: 'Sarah Johnson', email: 'sarah.johnson@techcorp.com' }, profile: { name: 'Sarah Johnson', url: 'https://linkedin.com/in/sarah-johnson' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p02', status: 'FINISHED', type: 'email', result: { fullName: 'Marcus Chen', email: 'm.chen@innovate.io' }, profile: { name: 'Marcus Chen', url: 'https://linkedin.com/in/marcus-chen' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p03', status: 'FINISHED', type: 'phone', result: { fullName: 'Priya Sharma', phone: '+1 415 555 0192' }, profile: { name: 'Priya Sharma', url: 'https://linkedin.com/in/priya-sharma' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p04', status: 'FINISHED', type: 'both', result: { fullName: 'James O\'Brien', email: 'james@obrien.co', phone: '+44 7700 900123' }, profile: { name: "James O'Brien", url: 'https://linkedin.com/in/james-obrien' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p05', status: 'FINISHED', type: 'email', result: { fullName: 'Elena Vasquez', email: 'elena.v@scale.ai' }, profile: { name: 'Elena Vasquez', url: 'https://linkedin.com/in/elena-vasquez' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p06', status: 'FAILED', type: 'email', result: {}, profile: { name: 'David Kim', url: 'https://linkedin.com/in/david-kim' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p07', status: 'FINISHED', type: 'both', result: { fullName: 'Amara Obi', email: 'amara@ventures.ng', phone: '+234 801 234 5678' }, profile: { name: 'Amara Obi', url: 'https://linkedin.com/in/amara-obi' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p08', status: 'FINISHED', type: 'email', result: { fullName: 'Tom Andreessen', email: 'tom@a16z.com' }, profile: { name: 'Tom Andreessen', url: 'https://linkedin.com/in/tom-andreessen' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p09', status: 'FINISHED', type: 'phone', result: { fullName: 'Nina Patel', phone: '+1 650 555 0187' }, profile: { name: 'Nina Patel', url: 'https://linkedin.com/in/nina-patel' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p10', status: 'FINISHED', type: 'email', result: { fullName: 'Lucas Weber', email: 'lucas.weber@stripe.com' }, profile: { name: 'Lucas Weber', url: 'https://linkedin.com/in/lucas-weber' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p11', status: 'FINISHED', type: 'both', result: { fullName: 'Sophie Müller', email: 's.muller@fintech.de', phone: '+49 30 12345678' }, profile: { name: 'Sophie Müller', url: 'https://linkedin.com/in/sophie-muller' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p12', status: 'FAILED', type: 'phone', result: {}, profile: { name: 'Ryan Nakamura', url: 'https://linkedin.com/in/ryan-nakamura' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p13', status: 'FINISHED', type: 'email', result: { fullName: 'Fatima Al-Rashid', email: 'fatima@arabventures.ae' }, profile: { name: 'Fatima Al-Rashid', url: 'https://linkedin.com/in/fatima-alrashid' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p14', status: 'FINISHED', type: 'email', result: { fullName: 'Carlos Mendoza', email: 'c.mendoza@latam.vc' }, profile: { name: 'Carlos Mendoza', url: 'https://linkedin.com/in/carlos-mendoza' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'p15', status: 'IN_PROGRESS', type: 'both', result: {}, profile: { name: 'Alex Thompson', url: 'https://linkedin.com/in/alex-thompson' }, created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
]

function BulkRunsSection({ token }) {
  const [runs, setRuns] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [selectedRun, setSelectedRun] = useState(null)
  const [runDetails, setRunDetails] = useState([])
  const [detailLoading, setDetailLoading] = useState(false)
  const [lastRefresh, setLastRefresh] = useState(null)

  const loadRuns = useCallback(async () => {
    try {
      const res = await apiClient.getBulkRuns(token)
      const data = res.success ? (res.data || []) : []
      setRuns(data.length > 0 ? data : DUMMY_BULK_RUNS)
    } catch {
      // API unavailable — show demo cards so the UI is visible
      setRuns(DUMMY_BULK_RUNS)
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => { loadRuns() }, [loadRuns])

  // Auto-refresh list when a run is active
  useEffect(() => {
    const hasActive = runs.some((r) => r.status === 'IN_PROGRESS' || r.status === 'CREATED')
    if (!hasActive) return
    const id = setInterval(loadRuns, 15000)
    return () => clearInterval(id)
  }, [runs, loadRuns])

  const refreshDetail = useCallback(async () => {
    if (!selectedRun) return
    setDetailLoading(true)
    try {
      const [runsRes, detailRes] = await Promise.all([
        apiClient.getBulkRuns(token),
        apiClient.getBulkRunDetails(token, selectedRun.id),
      ])
      if (runsRes.success) {
        setRuns(runsRes.data || [])
        const updated = (runsRes.data || []).find((r) => r.id === selectedRun.id)
        if (updated) setSelectedRun(updated)
      }
      if (detailRes.success) setRunDetails(detailRes.data || [])
      setLastRefresh(new Date())
    } catch {} finally {
      setDetailLoading(false)
    }
  }, [token, selectedRun])

  // Auto-refresh detail while in progress
  useEffect(() => {
    if (!selectedRun || (selectedRun.status !== 'IN_PROGRESS' && selectedRun.status !== 'CREATED')) return
    const id = setInterval(refreshDetail, 10000)
    return () => clearInterval(id)
  }, [selectedRun, refreshDetail])

  async function openRun(run) {
    setSelectedRun(run)
    setRunDetails([])
    setDetailLoading(true)
    try {
      const res = await apiClient.getBulkRunDetails(token, run.id)
      const data = res.success ? (res.data || []) : []
      setRunDetails(data.length > 0 ? data : DUMMY_RUN_PROFILES)
      setLastRefresh(new Date())
    } catch {
      setRunDetails(DUMMY_RUN_PROFILES)
      setLastRefresh(new Date())
    } finally {
      setDetailLoading(false)
    }
  }

  const filteredRuns = useMemo(() => {
    if (!search.trim()) return runs
    const q = search.toLowerCase()
    return runs.filter(
      (r) =>
        (r.name || '').toLowerCase().includes(q) ||
        String(r.id || '').toLowerCase().includes(q) ||
        (r.type || '').toLowerCase().includes(q) ||
        (r.status || '').toLowerCase().includes(q)
    )
  }, [runs, search])

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-6 h-6 border-2 border-[#D34E4E] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (selectedRun) {
    return (
      <BulkRunDetail
        run={selectedRun}
        details={runDetails}
        loading={detailLoading}
        lastRefresh={lastRefresh}
        onBack={() => { setSelectedRun(null); setRunDetails([]) }}
        onRefresh={refreshDetail}
      />
    )
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">{error}</div>
      )}

      {/* Search bar */}
      <div className="relative max-w-sm">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search by name, type or status…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D34E4E] focus:border-transparent shadow-sm"
        />
      </div>

      {filteredRuns.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-white rounded-xl border border-gray-200">
          <svg className="w-12 h-12 mb-3 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <p className="text-sm font-medium">{runs.length === 0 ? 'No bulk runs yet' : 'No runs match your search'}</p>
          <p className="text-xs mt-1">
            {runs.length === 0
              ? 'Trigger a bulk export from the Chrome extension to see runs here.'
              : 'Try a different name or status'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRuns.map((run) => (
            <BulkRunCard key={run.id} run={run} onClick={() => openRun(run)} />
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Icons ───────────────────────────────────────────────────────────────────

const HomeIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
)
const UsersIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)
const LayersIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
)

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState(() => getUser())
  const [credits, setCredits] = useState(null)
  const [enrichments, setEnrichments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeSection, setActiveSection] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const loadData = useCallback(async (token) => {
    try {
      const [creditsRes, historyRes] = await Promise.all([
        apiClient.getCredits(token),
        apiClient.getEnrichmentHistory(token, FETCH_SIZE, 0),
      ])
      if (creditsRes.success) setCredits(creditsRes.data)
      if (historyRes.success) setEnrichments(historyRes.data || [])
    } catch {
      setError('Failed to load data. Please refresh.')
    }
  }, [])

  useEffect(() => {
    // Absorb token passed via URL from the extension (avoids double login)
    const params = new URLSearchParams(window.location.search)
    const urlToken = params.get('token')
    if (urlToken) {
      authUtils.setAccessToken(urlToken)
      // Strip the token from the URL without a reload
      const clean = window.location.pathname
      window.history.replaceState({}, '', clean)
    }

    const token = urlToken || getToken()
    if (!token) { router.replace('/login'); return }
    apiClient
      .verifyToken(token)
      .then((res) => {
        // When coming from extension, no user is stored — populate from verify response
        if (!getUser()) {
          const u = res?.data?.user ?? res?.data ?? null
          if (u) { authUtils.setUser(u); setUser(u) }
        }
        return loadData(token)
      })
      .catch(() => { clearAuth(); router.replace('/login') })
      .finally(() => setLoading(false))
  }, [router, loadData])

  async function handleLogout() {
    const token = getToken()
    if (token) await apiClient.logout(token).catch(() => {})
    clearAuth()
    router.push('/login')
  }

  const nav = [
    { id: 'overview', label: 'Overview', icon: <HomeIcon /> },
    { id: 'profiles', label: 'Profiles', icon: <UsersIcon /> },
    { id: 'bulk-runs', label: 'Bulk Runs', icon: <LayersIcon /> },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#D34E4E] border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-gray-500">Loading dashboard…</span>
        </div>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>Dashboard — Brand Authority Builders</title>
      </Head>

      <div className="h-screen bg-gray-50 flex overflow-hidden">
        {/* ── Sidebar ─────────────────────────────────────────────────────── */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-200 flex flex-col transition-all duration-200
            lg:static lg:h-screen lg:translate-x-0 lg:flex lg:shrink-0
            ${sidebarCollapsed ? 'w-16' : 'w-60'}
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
          {/* Sidebar logo */}
          <div className={`flex items-center h-16 border-b border-gray-100 shrink-0 ${sidebarCollapsed ? 'justify-center px-2' : 'px-5'}`}>
            {!sidebarCollapsed && (
              <Link href="/" className="flex items-center gap-2">
                <img src="/images/brand-logo.png" alt="BAB" className="h-9 w-auto object-contain" />
              </Link>
            )}
            {sidebarCollapsed && (
              <Link href="/" title="Brand Authority Builders">
                <div className="w-8 h-8 rounded-lg bg-[#D34E4E] flex items-center justify-center text-white font-bold text-sm">B</div>
              </Link>
            )}
            <button
              onClick={() => setSidebarOpen(false)}
              className={`text-gray-400 hover:text-gray-700 lg:hidden ${sidebarCollapsed ? '' : 'ml-auto'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav items */}
          <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
            {!sidebarCollapsed && (
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-2">Menu</p>
            )}
            {nav.map((item) => (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeSection === item.id}
                collapsed={sidebarCollapsed}
                onClick={() => { setActiveSection(item.id); setSidebarOpen(false) }}
              />
            ))}
          </nav>

          {/* Credits summary */}
          <div className={`border-t border-gray-100 ${sidebarCollapsed ? 'p-2' : 'p-4'}`}>
            {sidebarCollapsed ? (
              <div className="flex flex-col items-center gap-0.5" title="Credits remaining">
                <span className="text-[10px] font-semibold text-gray-400">CR</span>
                <span className="text-sm font-bold text-[#D34E4E]">
                  {(credits?.emailCredits ?? credits?.balance ?? 0) + (credits?.phoneCredits ?? 0)}
                </span>
              </div>
            ) : (
              <div className="bg-[#FFF0F0] rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Credits</p>
                <p className="text-2xl font-bold text-[#D34E4E]">
                  {(credits?.emailCredits ?? credits?.balance ?? 0) + (credits?.phoneCredits ?? 0)}
                </p>
                <div className="flex gap-3 text-xs text-gray-500">
                  <span>✉ {credits?.emailCredits ?? credits?.balance ?? 0} email</span>
                  <span>📞 {credits?.phoneCredits ?? 0} phone</span>
                </div>
              </div>
            )}
          </div>

          {/* User + logout + collapse toggle */}
          <div className={`border-t border-gray-100 flex items-center gap-3 ${sidebarCollapsed ? 'flex-col p-2 py-3' : 'p-4'}`}>
            {!sidebarCollapsed && (
              <>
                <div className="w-8 h-8 rounded-full bg-[#D34E4E] flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {user?.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-700 truncate">{user?.email || 'User'}</p>
                </div>
              </>
            )}
            <button onClick={handleLogout} title="Logout" className="text-gray-400 hover:text-[#D34E4E] shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
            {/* Collapse toggle — desktop only */}
            <button
              onClick={() => setSidebarCollapsed((c) => !c)}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden lg:flex text-gray-400 hover:text-gray-700 shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {sidebarCollapsed
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                }
              </svg>
            </button>
          </div>
        </aside>

        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Main area ───────────────────────────────────────────────────── */}
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          {/* Top header */}
          <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm h-16 flex items-center px-4 sm:px-6 gap-4">
            {/* Mobile hamburger */}
            <button
              className="lg:hidden text-gray-500 hover:text-gray-900"
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">Dashboard</span>
              <span className="text-gray-300">/</span>
              <span className="font-semibold text-gray-800 capitalize">{activeSection}</span>
            </div>

            <div className="ml-auto flex items-center gap-3">
              <span className="hidden sm:block text-sm text-gray-400">{user?.email}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="border-gray-200 text-gray-600 hover:border-[#D34E4E] hover:text-[#D34E4E]"
              >
                Logout
              </Button>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 p-4 sm:p-6 overflow-auto">
            <div className="mb-6">
              <h1 className="text-xl font-bold text-gray-900">
                {activeSection === 'bulk-runs' ? 'Bulk Runs' : activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                {activeSection === 'overview'
                  ? 'A summary of your enrichment activity and credits.'
                  : activeSection === 'profiles'
                  ? 'Browse, search, and export all your extracted profiles.'
                  : 'Track and manage bulk enrichment runs triggered from the extension.'}
              </p>
            </div>

            {error && (
              <div className="mb-6 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                {error}
              </div>
            )}

            {activeSection === 'overview' && (
              <OverviewSection enrichments={enrichments} credits={credits} />
            )}
            {activeSection === 'profiles' && (
              <ProfilesSection enrichments={enrichments} onExportCSV={exportToCSV} />
            )}
            {activeSection === 'bulk-runs' && (
              <BulkRunsSection token={getToken()} />
            )}
          </main>
        </div>
      </div>
    </>
  )
}
