import { useState, useMemo, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './StatusBadge'
import { getEmails, getPhones, getProfileName, getLinkedInUrl, formatDate } from './utils'

const PAGE_SIZE = 10

export function ProfilesSection({ enrichments, onExportCSV }) {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)
  const [pageSizeInput, setPageSizeInput] = useState(String(PAGE_SIZE))
  const [selectedKeys, setSelectedKeys] = useState(new Set())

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

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setPage(1) }, [search, typeFilter, statusFilter, pageSize])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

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

          <div className="flex items-center gap-2 flex-wrap">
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
                        {formatDate(e.createdAt || e.created_at || e.completedAt || e.completed_at)}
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
