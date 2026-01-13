'use client';

import Link from 'next/link';
import { use } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { getAnalystById, getCallsByAnalyst, getAnalystPnlTimeline } from '../../../data/mock';

function StatCard({ value, label, subValue, subLabel }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {subValue && (
        <div className="mt-2 pt-2 border-t border-[#2a2a3a]">
          <span className={`text-lg font-semibold ${parseFloat(subValue) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {subValue}
          </span>
          <span className="text-sm text-gray-400 ml-1">{subLabel}</span>
        </div>
      )}
    </div>
  );
}

function PnlChart({ data }) {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            stroke="#6b7280"
            fontSize={12}
          />
          <YAxis
            stroke="#6b7280"
            fontSize={12}
            tickFormatter={(v) => `$${v}`}
            domain={['dataMin - 10', 'dataMax + 10']}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a24',
              border: '1px solid #2a2a3a',
              borderRadius: '8px',
            }}
            labelFormatter={formatDate}
            formatter={(value) => [`$${value.toFixed(2)}`, 'Balance']}
          />
          <ReferenceLine y={100} stroke="#6b7280" strokeDasharray="3 3" />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ fill: '#6366f1', strokeWidth: 0, r: 4 }}
            activeDot={{ r: 6, fill: '#818cf8' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function CallRow({ call }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="table-row flex items-center py-4 px-4 gap-4">
      <div className="w-24 text-sm text-gray-400">
        {formatDate(call.callDate)}
      </div>
      <div className="w-20">
        <span className="font-bold">{call.asset}</span>
      </div>
      <div className="w-16">
        <span className={`badge ${call.direction === 'BULL' ? 'badge-bull' : 'badge-bear'}`}>
          {call.direction}
        </span>
      </div>
      <div className="flex-1 text-sm text-gray-400 line-clamp-1">
        {call.sourceSnippet}
      </div>
      <div className="w-24 text-right text-sm">
        <div>Entry: ${call.entryPrice.toLocaleString()}</div>
        <div className="text-gray-400">Target: ${call.targetPrice.toLocaleString()}</div>
      </div>
      <div className="w-20 text-right">
        {call.status === 'OPEN' ? (
          <span className="badge badge-open">OPEN</span>
        ) : (
          <span className={call.pnlPercent >= 0 ? 'text-green-400' : 'text-red-400'}>
            {call.pnlPercent >= 0 ? '+' : ''}{call.pnlPercent.toFixed(1)}%
          </span>
        )}
      </div>
      <div className="w-16 text-center">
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

export default function AnalystPage({ params }) {
  const { slug } = use(params);
  const analyst = getAnalystById(slug);
  const calls = getCallsByAnalyst(slug);
  const pnlTimeline = getAnalystPnlTimeline(slug);

  if (!analyst) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold mb-4">Analyst not found</h1>
        <Link href="/" className="text-indigo-400 hover:underline">
          Back to dashboard
        </Link>
      </div>
    );
  }

  const wonCalls = calls.filter(c => c.status === 'WON').length;
  const lostCalls = calls.filter(c => c.status === 'LOST').length;
  const openCalls = calls.filter(c => c.status === 'OPEN').length;

  const avgWin = calls
    .filter(c => c.status === 'WON')
    .reduce((sum, c) => sum + c.pnlPercent, 0) / (wonCalls || 1);

  const avgLoss = calls
    .filter(c => c.status === 'LOST')
    .reduce((sum, c) => sum + c.pnlPercent, 0) / (lostCalls || 1);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start gap-6">
        <img
          src={analyst.avatar}
          alt={analyst.name}
          className="w-20 h-20 rounded-full bg-[#2a2a3a]"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{analyst.name}</h1>
          <p className="text-gray-400 mt-1">{analyst.bio}</p>
          <div className="flex gap-2 mt-3">
            {analyst.tags.map(tag => (
              <span key={tag} className="badge bg-[#2a2a3a] text-gray-300">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400">Email tracked</div>
          <div className="text-sm">{analyst.email}</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard
          value={`${analyst.accuracyPct.toFixed(1)}%`}
          label="Accuracy"
        />
        <StatCard
          value={analyst.totalCalls}
          label="Total Calls"
          subValue={openCalls.toString()}
          subLabel="open"
        />
        <StatCard
          value={wonCalls}
          label="Wins"
          subValue={`+${avgWin.toFixed(1)}%`}
          subLabel="avg"
        />
        <StatCard
          value={lostCalls}
          label="Losses"
          subValue={`${avgLoss.toFixed(1)}%`}
          subLabel="avg"
        />
        <StatCard
          value={`$${(100 + analyst.hypotheticalPnl).toFixed(2)}`}
          label="Hypothetical $100"
          subValue={`${analyst.hypotheticalPnl >= 0 ? '+' : ''}$${analyst.hypotheticalPnl.toFixed(2)}`}
          subLabel="P&L"
        />
      </div>

      {/* PnL Chart */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">Hypothetical $100 Performance</h2>
        <p className="text-sm text-gray-400 mb-4">
          If you invested $100 and followed every call from {analyst.name}, this would be your equity curve.
        </p>
        <PnlChart data={pnlTimeline} />
      </div>

      {/* Win/Loss Breakdown */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Win Rate by Asset</h2>
          <div className="space-y-3">
            {Object.entries(
              calls.reduce((acc, call) => {
                if (!acc[call.asset]) {
                  acc[call.asset] = { wins: 0, losses: 0, open: 0 };
                }
                if (call.status === 'WON') acc[call.asset].wins++;
                else if (call.status === 'LOST') acc[call.asset].losses++;
                else acc[call.asset].open++;
                return acc;
              }, {})
            ).map(([asset, stats]) => {
              const total = stats.wins + stats.losses;
              const winRate = total > 0 ? (stats.wins / total) * 100 : 0;
              return (
                <div key={asset} className="flex items-center gap-4">
                  <span className="w-16 font-medium">{asset}</span>
                  <div className="flex-1 h-2 bg-[#2a2a3a] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: `${winRate}%` }}
                    />
                  </div>
                  <span className="w-24 text-sm text-right">
                    <span className="text-green-400">{stats.wins}W</span>
                    <span className="text-gray-500"> / </span>
                    <span className="text-red-400">{stats.losses}L</span>
                    {stats.open > 0 && (
                      <span className="text-yellow-400"> ({stats.open})</span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Current Streak</h2>
          <div className="flex items-center gap-4 mb-4">
            {analyst.streak > 0 ? (
              <>
                <span className="text-4xl font-bold text-green-400">{analyst.streak}</span>
                <span className="text-gray-400">consecutive wins</span>
              </>
            ) : analyst.streak < 0 ? (
              <>
                <span className="text-4xl font-bold text-red-400">{Math.abs(analyst.streak)}</span>
                <span className="text-gray-400">consecutive losses</span>
              </>
            ) : (
              <span className="text-gray-400">No active streak</span>
            )}
          </div>
          <div className="flex gap-1 mt-4">
            {calls.slice(0, 10).map((call, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded flex items-center justify-center text-xs font-medium ${
                  call.status === 'WON' ? 'bg-green-500/20 text-green-400' :
                  call.status === 'LOST' ? 'bg-red-500/20 text-red-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}
                title={`${call.asset} - ${call.status}`}
              >
                {call.status === 'WON' ? 'W' : call.status === 'LOST' ? 'L' : 'O'}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">Last 10 calls (newest first)</p>
        </div>
      </div>

      {/* All Calls */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">All Historical Calls</h2>
        <div className="space-y-1 -mx-4">
          <div className="flex items-center py-2 px-4 gap-4 text-sm text-gray-400 border-b border-[#2a2a3a]">
            <div className="w-24">Date</div>
            <div className="w-20">Asset</div>
            <div className="w-16">Direction</div>
            <div className="flex-1">Thesis</div>
            <div className="w-24 text-right">Prices</div>
            <div className="w-20 text-right">Return</div>
            <div className="w-16 text-center">Result</div>
          </div>
          {calls.map(call => (
            <CallRow key={call.id} call={call} />
          ))}
        </div>
      </div>
    </div>
  );
}
