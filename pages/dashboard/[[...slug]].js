import { useState, useEffect, useCallback } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { apiClient } from '@/lib/api'
import { getToken, getUser, clearAuth, authUtils } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { OverviewSection } from '@/components/dashboard/OverviewSection'
import { ProfilesSection } from '@/components/dashboard/ProfilesSection'
import { BulkRunsSection, BulkRunDetail } from '@/components/dashboard/BulkRunsSection'
import { exportToCSV } from '@/components/dashboard/utils'

const FETCH_SIZE = 500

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

const NAV = [
  { id: 'overview', label: 'Overview', icon: <HomeIcon /> },
  { id: 'profiles', label: 'Profiles', icon: <UsersIcon /> },
  { id: 'bulk-runs', label: 'Bulk Runs', icon: <LayersIcon /> },
]

const SECTION_SUBTITLES = {
  overview: 'A summary of your enrichment activity and credits.',
  profiles: 'Browse, search, and export all your extracted profiles.',
  'bulk-runs': 'Track and manage bulk enrichment runs triggered from the extension.',
}

export default function DashboardPage() {
  const router = useRouter()

  // Derive section and runId from the catch-all slug
  // /dashboard           → section = 'overview'
  // /dashboard/profiles  → section = 'profiles'
  // /dashboard/bulk-runs → section = 'bulk-runs'
  // /dashboard/bulk-runs/:run_id → section = 'bulk-runs', runId = ':run_id'
  const slug = router.query.slug || []
  const section = slug[0] || 'overview'
  const runId = slug[1] || null

  const [user, setUser] = useState(() => getUser())
  const [credits, setCredits] = useState(null)
  const [enrichments, setEnrichments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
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
    const params = new URLSearchParams(window.location.search)
    const urlToken = params.get('token')

    if (urlToken) {
      authUtils.setAccessToken(urlToken)
      window.history.replaceState({}, '', window.location.pathname)
    }

    const token = urlToken || getToken()
    if (!token) { router.replace('/login'); return }

    apiClient
      .verifyToken(token)
      .then((res) => {
        if (!getUser()) {
          const u = res?.data?.user ?? res?.data ?? null
          if (u) { authUtils.setUser(u); setUser(u) }
        }
        return loadData(token)
      })
      .catch(() => { clearAuth(); router.replace('/login') })
      .finally(() => setLoading(false))
  }, [router, loadData])

  function navigate(sectionId) {
    setSidebarOpen(false)
    if (sectionId === 'overview') {
      router.push('/dashboard')
    } else {
      router.push(`/dashboard/${sectionId}`)
    }
  }

  async function handleLogout() {
    const token = getToken()
    if (token) await apiClient.logout(token).catch(() => {})
    clearAuth()
    router.push('/login')
  }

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

  const sectionLabel = NAV.find((n) => n.id === section)?.label
    || section.charAt(0).toUpperCase() + section.slice(1)

  // Breadcrumb segments
  const breadcrumb = []
  if (section !== 'overview') breadcrumb.push({ label: sectionLabel, href: `/dashboard/${section}` })
  if (runId) breadcrumb.push({ label: `Run #${runId.slice(-8).toUpperCase()}`, href: null })

  return (
    <>
      <Head>
        <title>Dashboard — Brand Authority Builders</title>
      </Head>

      <div className="h-screen bg-gray-50 flex overflow-hidden">
        <Sidebar
          nav={NAV}
          activeSection={section}
          onNavClick={navigate}
          collapsed={sidebarCollapsed}
          onCollapse={() => setSidebarCollapsed((c) => !c)}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          credits={credits}
          user={user}
          onLogout={handleLogout}
        />

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm h-16 flex items-center px-4 sm:px-6 gap-4">
            <button
              className="lg:hidden text-gray-500 hover:text-gray-900"
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">Dashboard</span>
              {breadcrumb.map((crumb, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="text-gray-300">/</span>
                  {crumb.href && i < breadcrumb.length - 1 ? (
                    <button
                      onClick={() => router.push(crumb.href)}
                      className="text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className="font-semibold text-gray-800">{crumb.label}</span>
                  )}
                </span>
              ))}
              {breadcrumb.length === 0 && (
                <>
                  <span className="text-gray-300">/</span>
                  <span className="font-semibold text-gray-800">{sectionLabel}</span>
                </>
              )}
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

          <main className="flex-1 p-4 sm:p-6 overflow-auto">
            {!runId && (
              <div className="mb-6">
                <h1 className="text-xl font-bold text-gray-900">{sectionLabel}</h1>
                <p className="text-sm text-gray-500 mt-0.5">{SECTION_SUBTITLES[section] || ''}</p>
              </div>
            )}

            {error && (
              <div className="mb-6 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                {error}
              </div>
            )}

            {section === 'overview' && (
              <OverviewSection enrichments={enrichments} credits={credits} />
            )}
            {section === 'profiles' && (
              <ProfilesSection enrichments={enrichments} onExportCSV={exportToCSV} />
            )}
            {section === 'bulk-runs' && !runId && (
              <BulkRunsSection
                token={getToken()}
                onRunClick={(run) => router.push(`/dashboard/bulk-runs/${run.run_id}`)}
              />
            )}
            {section === 'bulk-runs' && runId && (
              <BulkRunDetail
                token={getToken()}
                runId={runId}
                onBack={() => router.push('/dashboard/bulk-runs')}
              />
            )}
          </main>
        </div>
      </div>
    </>
  )
}
