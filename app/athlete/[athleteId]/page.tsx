import Image from 'next/image'

type Props = { params: { athleteId: string } }

export default async function AthletePage({ params }: Props) {
  const athleteId = params.athleteId
  let athlete: any = null
  try {
    const res = await fetch(`/api/athletes/${athleteId}`, { cache: 'no-store' })
    if (res.ok) athlete = await res.json()
  } catch (e) {
    /* ignore fetch errors and show placeholders */
  }

  const profilePic = athlete?.profile_pic || 'https://via.placeholder.com/160'
  const name = athlete?.name || 'Unknown Athlete'
  const membership = athlete?.membership || 'Member'
  const country = athlete?.country_iso || '—'

  return (
    <main className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto p-6">
        <div className="card p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-100 dark:bg-[#1b3327]">
            <Image src={profilePic} alt={name} width={64} height={64} className="object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-lg font-bold truncate">{name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{membership} • {country}</p>
          </div>
          <div className="text-slate-400">⚙️</div>
        </div>

        <section className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-[#152b20] p-6 rounded-xl border border-slate-200 dark:border-primary/10 shadow-sm">
            <div className="text-slate-500 text-sm">Total Finishers</div>
            <div className="mt-2 text-2xl font-bold">—</div>
          </div>

          <div className="bg-white dark:bg-[#152b20] p-6 rounded-xl border border-slate-200 dark:border-primary/10 shadow-sm">
            <div className="text-slate-500 text-sm">Avg. Finish Time</div>
            <div className="mt-2 text-2xl font-bold">—</div>
          </div>

          <div className="bg-white dark:bg-[#152b20] p-6 rounded-xl border border-slate-200 dark:border-primary/10 shadow-sm">
            <div className="text-slate-500 text-sm">Avg. Water Temp</div>
            <div className="mt-2 text-2xl font-bold">—</div>
          </div>

          <div className="bg-white dark:bg-[#152b20] p-6 rounded-xl border border-slate-200 dark:border-primary/10 shadow-sm">
            <div className="text-slate-500 text-sm">DNF Rate</div>
            <div className="mt-2 text-2xl font-bold">—</div>
          </div>
        </section>

        <section className="mt-8 bg-white dark:bg-[#152b20] p-6 rounded-xl border border-slate-200 dark:border-primary/10 shadow-sm">
          <h3 className="font-bold text-lg">Athlete Leaderboard (sample)</h3>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-background-dark/30 text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-widest font-bold">
                <tr>
                  <th className="px-4 py-3">Rank</th>
                  <th className="px-4 py-3">Athlete</th>
                  <th className="px-4 py-3">Country</th>
                  <th className="px-4 py-3">Swim</th>
                  <th className="px-4 py-3">Bike</th>
                  <th className="px-4 py-3">Run</th>
                  <th className="px-4 py-3 text-primary">Finish</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-primary/5">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-400">01</td>
                  <td className="px-4 py-3">Sam Bennett</td>
                  <td className="px-4 py-3">USA</td>
                  <td className="px-4 py-3 font-mono">00:48:12</td>
                  <td className="px-4 py-3 font-mono">04:02:10</td>
                  <td className="px-4 py-3 font-mono">02:44:55</td>
                  <td className="px-4 py-3 font-mono font-bold text-primary">07:40:24</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </main>
  )
}
