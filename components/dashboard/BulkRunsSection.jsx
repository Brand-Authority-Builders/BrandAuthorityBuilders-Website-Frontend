import { useState, useMemo, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { apiClient } from '@/lib/api'
import { StatCard } from './Charts'
import { StatusBadge } from './StatusBadge'
import { getEmails, getPhones, getProfileName, getLinkedInUrl, formatDate, exportToCSV } from './utils'

// ─── Badges ──────────────────────────────────────────────────────────────────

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

// ─── Dummy data ───────────────────────────────────────────────────────────────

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

// ─── BulkRunCard ─────────────────────────────────────────────────────────────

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

// ─── BulkRunDetail ────────────────────────────────────────────────────────────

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
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-3 border-b border-gray-100">
          <div className="flex items-center gap-3 flex-1 min-w-0">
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

// ─── BulkRunsSection ──────────────────────────────────────────────────────────

export function BulkRunsSection({ token }) {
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
      setRuns(DUMMY_BULK_RUNS)
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => { loadRuns() }, [loadRuns])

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
