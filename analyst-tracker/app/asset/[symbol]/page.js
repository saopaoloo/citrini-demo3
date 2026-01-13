'use client';

import { use } from 'react';
import Link from 'next/link';
import { getCallsByAsset, getAssetSentiment, analysts } from '../../../data/mock';

function CallCard({ call }) {
  const analyst = analysts.find(a => a.id === call.analystId);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <Link href={`/analyst/${analyst?.id}`} className="flex items-center gap-3">
          <img
            src={analyst?.avatar}
            alt={analyst?.name}
            className="w-10 h-10 rounded-full bg-[#2a2a3a]"
          />
          <div>
            <span className="font-medium hover:text-indigo-400">{analyst?.name}</span>
            <div className="text-xs text-gray-400">{formatDate(call.callDate)}</div>
          </div>
        </Link>
        <div className="flex gap-2">
          <span className={`badge ${call.direction === 'BULL' ? 'badge-bull' : 'badge-bear'}`}>
            {call.direction}
          </span>
          <span className={`badge ${
            call.status === 'WON' ? 'badge-bull' :
            call.status === 'LOST' ? 'badge-bear' :
            'badge-open'
          }`}>
            {call.status}
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-300 mb-4">
        "{call.sourceSnippet}"
      </p>

      <div className="grid grid-cols-3 gap-4 text-center border-t border-[#2a2a3a] pt-4">
        <div>
          <div className="text-lg font-bold">${call.entryPrice.toLocaleString()}</div>
          <div className="text-xs text-gray-400">Entry</div>
        </div>
        <div>
          <div className="text-lg font-bold text-green-400">${call.targetPrice.toLocaleString()}</div>
          <div className="text-xs text-gray-400">Target</div>
        </div>
        <div>
          {call.status === 'OPEN' ? (
            <>
              <div className="text-lg font-bold text-yellow-400">-</div>
              <div className="text-xs text-gray-400">Open</div>
            </>
          ) : (
            <>
              <div className={`text-lg font-bold ${call.pnlPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {call.pnlPercent >= 0 ? '+' : ''}{call.pnlPercent.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-400">Result</div>
            </>
          )}
        </div>
      </div>

      {call.outcomePrice && (
        <div className="mt-4 pt-4 border-t border-[#2a2a3a] text-sm text-gray-400">
          Closed at ${call.outcomePrice.toLocaleString()} on {formatDate(call.outcomeDate)}
        </div>
      )}
    </div>
  );
}

export default function AssetPage({ params }) {
  const { symbol } = use(params);
  const calls = getCallsByAsset(symbol);
  const allSentiment = getAssetSentiment();
  const sentiment = allSentiment.find(s => s.asset === symbol);

  if (calls.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold mb-4">Asset not found</h1>
        <Link href="/assets" className="text-indigo-400 hover:underline">
          Back to assets
        </Link>
      </div>
    );
  }

  const openCalls = calls.filter(c => c.status === 'OPEN');
  const closedCalls = calls.filter(c => c.status !== 'OPEN');
  const wonCalls = calls.filter(c => c.status === 'WON');
  const lostCalls = calls.filter(c => c.status === 'LOST');

  const winRate = closedCalls.length > 0
    ? (wonCalls.length / closedCalls.length) * 100
    : 0;

  const avgReturn = closedCalls.length > 0
    ? closedCalls.reduce((sum, c) => sum + (c.pnlPercent || 0), 0) / closedCalls.length
    : 0;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{symbol}</h1>
          <p className="text-gray-400 mt-1">{sentiment?.assetName}</p>
        </div>
        <span className={`badge text-lg px-4 py-2 ${
          sentiment?.overall === 'BULLISH' ? 'badge-bull' :
          sentiment?.overall === 'BEARISH' ? 'badge-bear' :
          'badge-neutral'
        }`}>
          {sentiment?.overall || 'NEUTRAL'}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="stat-card">
          <div className="stat-value">{calls.length}</div>
          <div className="stat-label">Total Calls</div>
        </div>
        <div className="stat-card">
          <div className="flex gap-2 items-baseline">
            <span className="stat-value text-green-400">{sentiment?.bullCount || 0}</span>
            <span className="text-gray-500">/</span>
            <span className="stat-value text-red-400">{sentiment?.bearCount || 0}</span>
          </div>
          <div className="stat-label">Bull / Bear</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-yellow-400">{openCalls.length}</div>
          <div className="stat-label">Open</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{winRate.toFixed(0)}%</div>
          <div className="stat-label">Win Rate</div>
        </div>
        <div className="stat-card">
          <div className={`stat-value ${avgReturn >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {avgReturn >= 0 ? '+' : ''}{avgReturn.toFixed(1)}%
          </div>
          <div className="stat-label">Avg Return</div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Analysts Covering {symbol}</h2>
        <div className="flex flex-wrap gap-4">
          {sentiment?.analysts.map(name => {
            const analyst = analysts.find(a => a.name === name);
            if (!analyst) return null;

            const analystCalls = calls.filter(c => c.analystId === analyst.id);
            const bullCalls = analystCalls.filter(c => c.direction === 'BULL').length;
            const bearCalls = analystCalls.filter(c => c.direction === 'BEAR').length;

            return (
              <Link
                key={analyst.id}
                href={`/analyst/${analyst.id}`}
                className="flex items-center gap-3 bg-[#2a2a3a] rounded-lg p-3 hover:bg-[#3a3a4a] transition-colors"
              >
                <img
                  src={analyst.avatar}
                  alt={analyst.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="font-medium">{analyst.name}</div>
                  <div className="text-xs">
                    <span className="text-green-400">{bullCalls} bull</span>
                    <span className="text-gray-500"> / </span>
                    <span className="text-red-400">{bearCalls} bear</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">All {symbol} Calls</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {calls.map(call => (
            <CallCard key={call.id} call={call} />
          ))}
        </div>
      </div>
    </div>
  );
}
