import { StatCard, CreditDonut, DonutChart } from './Charts'
import { StatusBadge } from './StatusBadge'
import { getEmails, getPhones, getProfileName, formatDate } from './utils'

export function OverviewSection({ enrichments, credits }) {
  const emailCredits = credits?.emailCredits ?? credits?.balance ?? 0
  const phoneCredits = credits?.phoneCredits ?? 0
  const totalCredits = emailCredits + phoneCredits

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
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Profiles" value={enrichments.length} sub="extracted" />
        <StatCard label="Emails Found" value={enrichments.filter((e) => getEmails(e) !== '—').length} sub="profiles with email" />
        <StatCard label="Phones Found" value={enrichments.filter((e) => getPhones(e) !== '—').length} sub="profiles with phone" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Status Breakdown</h3>
          <DonutChart data={statusChartData} />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Export Type</h3>
          <DonutChart data={typeChartData} />
        </div>
      </div>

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
                    {formatDate(e.createdAt || e.created_at || e.completedAt || e.completed_at)}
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
