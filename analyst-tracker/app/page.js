'use client';

import Link from 'next/link';
import { analysts, getAssetSentiment, getRecentCalls, emailDigest } from '../data/mock';

function SentimentBar({ bullCount, bearCount }) {
  const total = bullCount + bearCount;
  const bullPct = (bullCount / total) * 100;

  return (
    <div className="sentiment-bar w-full bg-[#2a2a3a]">
      <div className="sentiment-bull" style={{ width: `${bullPct}%` }} />
    </div>
  );
}

function StatCard({ value, label, trend, trendUp }) {
  return (
    <div className="stat-card">
      <div className="flex items-end gap-2">
        <span className="stat-value">{value}</span>
        {trend && (
          <span className={`text-sm ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
            {trendUp ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function AnalystRow({ analyst, rank }) {
  const isPositive = analyst.hypotheticalPnl >= 0;

  return (
    <Link href={`/analyst/${analyst.id}`} className="table-row flex items-center py-4 px-4 gap-4">
      <span className="text-gray-500 w-6">#{rank}</span>
      <img
        src={analyst.avatar}
        alt={analyst.name}
        className="w-10 h-10 rounded-full bg-[#2a2a3a]"
      />
      <div className="flex-1">
        <div className="font-medium">{analyst.name}</div>
        <div className="text-sm text-gray-400">{analyst.totalCalls} calls</div>
      </div>
      <div className="text-right">
        <div className="font-medium">{analyst.accuracyPct.toFixed(1)}%</div>
        <div className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{analyst.hypotheticalPnl.toFixed(2)}
        </div>
      </div>
      <div className="w-16 text-right">
        {analyst.streak > 0 ? (
          <span className="badge badge-bull">{analyst.streak}W</span>
        ) : analyst.streak < 0 ? (
          <span className="badge badge-bear">{Math.abs(analyst.streak)}L</span>
        ) : (
          <span className="badge badge-neutral">-</span>
        )}
      </div>
    </Link>
  );
}

function CallCard({ call }) {
  const analyst = analysts.find(a => a.id === call.analystId);

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <img
            src={analyst?.avatar}
            alt={analyst?.name}
            className="w-8 h-8 rounded-full bg-[#2a2a3a]"
          />
          <div>
            <Link href={`/analyst/${analyst?.id}`} className="font-medium hover:text-indigo-400">
              {analyst?.name}
            </Link>
            <div className="text-xs text-gray-400">
              {new Date(call.callDate).toLocaleDateString()}
            </div>
          </div>
        </div>
        <span className={`badge ${call.direction === 'BULL' ? 'badge-bull' : 'badge-bear'}`}>
          {call.direction}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg font-bold">{call.asset}</span>
        <span className="text-gray-400 text-sm">{call.assetName}</span>
      </div>

      <div className="text-sm text-gray-400 mb-3 line-clamp-2">
        {call.sourceSnippet}
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex gap-4">
          <span>Entry: <span className="text-white">${call.entryPrice.toLocaleString()}</span></span>
          <span>Target: <span className="text-green-400">${call.targetPrice.toLocaleString()}</span></span>
        </div>
        <span className={`badge ${
          call.status === 'WON' ? 'badge-bull' :
          call.status === 'LOST' ? 'badge-bear' :
          'badge-open'
        }`}>
          {call.status}
        </span>
      </div>
    </div>
  );
}

function AssetSentimentRow({ sentiment }) {
  return (
    <div className="table-row flex items-center py-3 px-4 gap-4">
      <div className="w-20">
        <span className="font-bold">{sentiment.asset}</span>
      </div>
      <div className="flex-1">
        <SentimentBar bullCount={sentiment.bullCount} bearCount={sentiment.bearCount} />
      </div>
      <div className="w-20 text-center text-sm">
        <span className="text-green-400">{sentiment.bullCount}</span>
        <span className="text-gray-500"> / </span>
        <span className="text-red-400">{sentiment.bearCount}</span>
      </div>
      <div className="w-24">
        <span className={`badge ${
          sentiment.overall === 'BULLISH' ? 'badge-bull' :
          sentiment.overall === 'BEARISH' ? 'badge-bear' :
          'badge-neutral'
        }`}>
          {sentiment.overall}
        </span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const assetSentiment = getAssetSentiment();
  const recentCalls = getRecentCalls();
  const sortedAnalysts = [...analysts].sort((a, b) => b.accuracyPct - a.accuracyPct);

  const totalCalls = analysts.reduce((sum, a) => sum + a.totalCalls, 0);
  const avgAccuracy = analysts.reduce((sum, a) => sum + a.accuracyPct, 0) / analysts.length;
  const openCalls = recentCalls.filter(c => c.status === 'OPEN').length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-400 mt-1">Track your newsletter analysts and their calls</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right text-sm">
            <div className="text-gray-400">Next digest</div>
            <div className="text-white">{new Date(emailDigest.nextScheduled).toLocaleDateString()}</div>
          </div>
          <Link href="/settings" className="btn-primary">
            Configure Emails
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard value={analysts.length} label="Analysts Tracked" />
        <StatCard value={totalCalls} label="Total Calls" trend="12 this week" trendUp />
        <StatCard value={`${avgAccuracy.toFixed(1)}%`} label="Avg Accuracy" />
        <StatCard value={openCalls} label="Open Positions" />
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Asset Sentiment */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Asset Sentiment</h2>
              <Link href="/assets" className="text-indigo-400 text-sm hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-1">
              <div className="flex items-center py-2 px-4 gap-4 text-sm text-gray-400">
                <div className="w-20">Asset</div>
                <div className="flex-1">Bull / Bear Ratio</div>
                <div className="w-20 text-center">Calls</div>
                <div className="w-24">Sentiment</div>
              </div>
              {assetSentiment.slice(0, 8).map(sentiment => (
                <AssetSentimentRow key={sentiment.asset} sentiment={sentiment} />
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Leaderboard</h2>
              <Link href="/analysts" className="text-indigo-400 text-sm hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-1 -mx-4">
              {sortedAnalysts.map((analyst, i) => (
                <AnalystRow key={analyst.id} analyst={analyst} rank={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Calls */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Recent Calls</h2>
          <Link href="/calls" className="text-indigo-400 text-sm hover:underline">
            View all calls
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentCalls.slice(0, 6).map(call => (
            <CallCard key={call.id} call={call} />
          ))}
        </div>
      </div>
    </div>
  );
}
