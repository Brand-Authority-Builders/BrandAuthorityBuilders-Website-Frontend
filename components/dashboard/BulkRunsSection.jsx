import { useState, useMemo, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { apiClient } from '@/lib/api'
import { CreditDonut } from './Charts'
import { StatusBadge } from './StatusBadge'
import { formatDate, exportBulkRunToCSV, getEnrichStatus } from './utils'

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
    ENRICHING: 'bg-amber-100 text-amber-700',
    CREATED: 'bg-gray-100 text-gray-600',
    FAILED: 'bg-red-100 text-red-700',
  }
  const cls = map[status] || 'bg-gray-100 text-gray-500'
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {status === 'IN_PROGRESS' && (
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
      )}
      {status === 'ENRICHING' && (
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
      )}
      {status ? status.replace(/_/g, ' ') : '—'}
    </span>
  )
}

function EnrichStatusBadge({ value }) {
  const status = getEnrichStatus(value)
  if (status === 'Pending') return (
    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-500">
      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-pulse" />
      Pending
    </span>
  )
  if (status === 'Not found') return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-orange-50 text-orange-500">
      Not found
    </span>
  )
  return (
    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-green-50 text-green-600">
      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
      Found
    </span>
  )
}

// ─── BulkRunCard ─────────────────────────────────────────────────────────────

function TrashIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  )
}

function DeleteConfirmModal({ runId, onConfirm, onCancel, loading }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6">
        <h3 className="text-base font-bold text-gray-900 mb-2">Delete this run?</h3>
        <p className="text-sm text-gray-500 mb-6">
          This will permanently delete the bulk run and its profile associations. The scraped profiles are kept in the system for reuse. This cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors disabled:opacity-40 flex items-center gap-2"
          >
            {loading && <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

function BulkRunCard({ run, onClick, onDelete }) {
  const total = run.profile_count ?? 0
  const isActive = run.status === 'IN_PROGRESS' || run.status === 'CREATED'
  const shortId = String(run.run_id || '').slice(-8).toUpperCase() || '—'

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm cursor-pointer hover:border-[#D34E4E] hover:shadow-md transition-all group relative"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="min-w-0 flex-1 mr-2">
          <p className="text-sm font-bold text-gray-900 truncate">Run #{shortId}</p>
          <p className="text-[10px] text-gray-400 mt-0.5 font-mono">{shortId} · {formatDate(run.created_at)}</p>
        </div>
        <div className="flex items-center gap-2">
          <RunStatusBadge status={run.status} />
          <button
            onClick={(e) => { e.stopPropagation(); onDelete() }}
            className="text-gray-300 hover:text-red-500 transition-colors p-1 rounded"
            title="Delete run"
          >
            <TrashIcon />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <RunTypeBadge type={run.enrich_type} />
      </div>

      <div className="space-y-1.5 mb-4">
        <div className="flex justify-between text-xs text-gray-500">
          <span>{total} profile{total !== 1 ? 's' : ''}</span>
          <span className={isActive ? 'text-blue-500 font-medium' : ''}>{run.status?.replace(/_/g, ' ')}</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${isActive ? 'w-1/3 animate-pulse' : run.status === 'COMPLETED' ? 'w-full' : 'w-0'}`}
            style={{ backgroundColor: run.status === 'FAILED' ? '#ef4444' : '#D34E4E' }}
          />
        </div>
      </div>

      <button className="w-full text-xs font-semibold text-[#D34E4E] bg-[#FFF0F0] group-hover:bg-[#D34E4E] group-hover:text-white py-2 rounded-lg transition-colors">
        View Details →
      </button>
    </div>
  )
}

// ─── BulkRunDetail ────────────────────────────────────────────────────────────
// Self-contained: fetches its own run metadata and profiles.

export function BulkRunDetail({ token, runId, onBack }) {
  const [run, setRun] = useState(null)
  const [details, setDetails] = useState([])
  const [loading, setLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState(new Set())
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [nameFilter, setNameFilter] = useState('')

  const fetchAll = useCallback(async () => {
    try {
      const [runsRes, detailRes] = await Promise.all([
        apiClient.getBulkRuns(token),
        apiClient.getBulkRunDetails(token, runId),
      ])
      if (runsRes.success) {
        const found = (runsRes.data || []).find((r) => r.run_id === runId)
        if (found) setRun(found)
      }
      if (detailRes.success) setDetails(detailRes.data || [])
      setLastRefresh(new Date())
    } catch {
      // keep existing state on error
    } finally {
      setLoading(false)
    }
  }, [token, runId])

  useEffect(() => { fetchAll() }, [fetchAll])

  // Auto-refresh while the run is active
  useEffect(() => {
    if (!run || (run.status !== 'IN_PROGRESS' && run.status !== 'CREATED')) return
    const id = setInterval(fetchAll, 10000)
    return () => clearInterval(id)
  }, [run, fetchAll])

  // Reset page when filter changes
  useEffect(() => { setPage(1) }, [nameFilter])

  const filteredDetails = useMemo(() => {
    if (!nameFilter.trim()) return details
    const q = nameFilter.toLowerCase()
    return details.filter((e) => getProfileName(e).toLowerCase().includes(q))
  }, [details, nameFilter])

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

  const showEmail = run?.enrich_type === 'email' || run?.enrich_type === 'both'
  const showPhone = run?.enrich_type === 'phone' || run?.enrich_type === 'both'

  const emailCreditsUsed = run?.email_credits_used ?? null
  const phoneCreditsUsed = run?.phone_credits_used ?? null
  const emailFound = showEmail ? details.filter((e) => e.emails?.length > 0).length : null
  const phoneFound = showPhone ? details.filter((e) => e.phones?.length > 0).length : null

  async function handleDelete() {
    setDeleting(true)
    try {
      await apiClient.deleteBulkRun(token, runId)
      onBack()
    } catch {
      setDeleting(false)
      setShowDeleteModal(false)
    }
  }

  const isActive = run?.status === 'IN_PROGRESS' || run?.status === 'CREATED'
  const shortId = String(runId || '').slice(-8).toUpperCase()

  if (loading && !run) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-6 h-6 border-2 border-[#D34E4E] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <>
    {showDeleteModal && (
      <DeleteConfirmModal
        runId={runId}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        loading={deleting}
      />
    )}
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="mb-6">
            <h1 className="text-xl font-bold text-gray-900">Run #{shortId}</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {run ? formatDate(run.created_at) : ''}
              {run?.enrich_type && <span className="ml-2 capitalize">· {run.enrich_type} enrichment</span>}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {run && <RunStatusBadge status={run.status} />}
          {run && <RunTypeBadge type={run.enrich_type} />}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-600 transition-colors border border-red-200 hover:border-red-400 px-2.5 py-1.5 rounded-lg"
            title="Delete this run"
          >
            <TrashIcon />
            Delete run
          </button>
          <button
            onClick={fetchAll}
            disabled={loading}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#D34E4E] transition-colors disabled:opacity-40"
          >
            <svg className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {lastRefresh ? `Updated ${lastRefresh.toLocaleTimeString()}` : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Stats card */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        {/* Enrichment donuts */}
        {(showEmail || showPhone) && (
          <div className={`grid ${showEmail && showPhone ? 'grid-cols-2' : 'grid-cols-1 max-w-xs mx-auto'} gap-8`}>
            {showEmail && (
              <div className="flex flex-col items-center gap-3">
                <CreditDonut
                  label="Emails Found"
                  value={emailFound ?? 0}
                  total={details.length}
                  color="#10B981"
                />
                <div className="w-full space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Discovered</span>
                    <span className="font-semibold text-gray-900">
                      {emailFound ?? 0} / {details.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Credits used</span>
                    <span className="font-semibold text-gray-900">
                      {emailCreditsUsed ?? '—'} / {run?.profile_count ?? 0}
                    </span>
                  </div>
                </div>
              </div>
            )}
            {showPhone && (
              <div className="flex flex-col items-center gap-3">
                <CreditDonut
                  label="Phones Found"
                  value={phoneFound ?? 0}
                  total={details.length}
                  color="#4C77FF"
                />
                <div className="w-full space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Discovered</span>
                    <span className="font-semibold text-gray-900">
                      {phoneFound ?? 0} / {details.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Credits used</span>
                    <span className="font-semibold text-gray-900">
                      {phoneCreditsUsed ?? '—'} / {run?.profile_count ?? 0}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {isActive && (
          <p className="text-[10px] text-gray-400 mt-4">Auto-refreshing every 10 seconds</p>
        )}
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
          <div className="flex items-center gap-2 shrink-0">
            {selectedKeys.size > 0 && (
              <Button
                size="sm"
                onClick={() => exportBulkRunToCSV(exportTarget, run?.enrich_type)}
                disabled={exportTarget.length === 0}
                className="bg-white border border-[#D34E4E] text-[#D34E4E] hover:bg-[#FFF0F0] disabled:opacity-40"
              >
                <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export {selectedKeys.size} selected
              </Button>
            )}
            <Button
              size="sm"
              onClick={() => exportBulkRunToCSV(details, run?.enrich_type)}
              disabled={details.length === 0}
              className="bg-[#D34E4E] hover:bg-[#b83e3e] text-white disabled:opacity-40"
            >
              <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export All
            </Button>
          </div>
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
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Profile</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Company</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Location</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Scrape</th>
                  {showEmail && <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Email</th>}
                  {showPhone && <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone</th>}
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">LinkedIn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map((e, i) => {
                  const absIdx = (page - 1) * pageSize + i
                  const key = rowKey(e, absIdx)
                  const selected = selectedKeys.has(key)
                  const linkedInUrl = e.profile_url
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
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {e.profile_picture_url ? (
                            <img
                              src={e.profile_picture_url}
                              alt={e.full_name || ''}
                              className="w-8 h-8 rounded-full object-cover shrink-0 border border-gray-200"
                              onError={(ev) => { ev.currentTarget.style.display = 'none'; ev.currentTarget.nextSibling.style.display = 'flex' }}
                            />
                          ) : null}
                          <div
                            className="w-8 h-8 rounded-full bg-[#F5E0E0] shrink-0 items-center justify-center text-[#D34E4E] text-xs font-bold"
                            style={{ display: e.profile_picture_url ? 'none' : 'flex' }}
                          >
                            {(e.first_name?.[0] || e.full_name?.[0] || '?').toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate max-w-[140px]">
                              {e.full_name || [e.first_name, e.last_name].filter(Boolean).join(' ') || '—'}
                            </p>
                            {(e.first_name || e.last_name) && e.full_name && (
                              <p className="text-[10px] text-gray-400 truncate max-w-[140px]">
                                {e.first_name} {e.last_name}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs max-w-[160px] truncate" onClick={(ev) => ev.stopPropagation()}>
                        {e.current_company_url ? (
                          <a href={e.current_company_url} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[#D34E4E] hover:underline">
                            {e.current_company || '—'}
                          </a>
                        ) : (
                          <span className="text-gray-600">{e.current_company || '—'}</span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-gray-500 text-xs max-w-[160px] truncate">
                        {e.location || '—'}
                      </td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-green-50 text-green-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          Scraped
                        </span>
                      </td>
                      {showEmail && (
                        <td className="px-3 py-3 text-xs max-w-[200px]">
                          <div className="flex flex-col gap-1">
                            <EnrichStatusBadge value={e.emails} />
                            {e.emails?.length > 0 && (
                              <div className="flex flex-col gap-0.5 mt-0.5">
                                {e.emails.map((x, idx) => (
                                  <span key={idx} className="text-gray-800 truncate block">{x.email}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        </td>
                      )}
                      {showPhone && (
                        <td className="px-3 py-3 text-xs max-w-[160px]">
                          <div className="flex flex-col gap-1">
                            <EnrichStatusBadge value={e.phones} />
                            {e.phones?.length > 0 && (
                              <div className="flex flex-col gap-0.5 mt-0.5">
                                {e.phones.map((x, idx) => (
                                  <span key={idx} className="text-gray-800 truncate block">{x.number}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        </td>
                      )}
                      <td className="px-3 py-3" onClick={(ev) => ev.stopPropagation()}>
                        {linkedInUrl ? (
                          <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-[#D34E4E] hover:underline text-xs">View</a>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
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
    </>
  )
}

// ─── BulkRunsSection (list view) ──────────────────────────────────────────────

export function BulkRunsSection({ token, onRunClick }) {
  const [runs, setRuns] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null) // run_id awaiting confirmation
  const [deleting, setDeleting] = useState(false)

  const loadRuns = useCallback(async () => {
    try {
      const res = await apiClient.getBulkRuns(token)
      setRuns(res.success ? (res.data || []) : [])
      if (!res.success) setError('Failed to load bulk runs.')
    } catch {
      setError('Failed to load bulk runs.')
      setRuns([])
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => { loadRuns() }, [loadRuns])

  // Auto-refresh while any run is active
  useEffect(() => {
    const hasActive = runs.some((r) => r.status === 'IN_PROGRESS' || r.status === 'CREATED')
    if (!hasActive) return
    const id = setInterval(loadRuns, 15000)
    return () => clearInterval(id)
  }, [runs, loadRuns])

  const filteredRuns = useMemo(() => {
    if (!search.trim()) return runs
    const q = search.toLowerCase()
    return runs.filter(
      (r) =>
        String(r.run_id || '').toLowerCase().includes(q) ||
        (r.enrich_type || '').toLowerCase().includes(q) ||
        (r.status || '').toLowerCase().includes(q)
    )
  }, [runs, search])

  async function handleDelete() {
    if (!pendingDelete) return
    setDeleting(true)
    try {
      await apiClient.deleteBulkRun(token, pendingDelete)
      setRuns((prev) => prev.filter((r) => r.run_id !== pendingDelete))
      setPendingDelete(null)
    } catch {
      // keep modal open so user can retry
    } finally {
      setDeleting(false)
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-6 h-6 border-2 border-[#D34E4E] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <>
    {pendingDelete && (
      <DeleteConfirmModal
        runId={pendingDelete}
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
        loading={deleting}
      />
    )}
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
          placeholder="Search by type or status…"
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
              : 'Try a different type or status'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRuns.map((run) => (
            <BulkRunCard
              key={run.run_id}
              run={run}
              onClick={() => onRunClick(run)}
              onDelete={() => setPendingDelete(run.run_id)}
            />
          ))}
        </div>
      )}
    </div>
    </>
  )
}
