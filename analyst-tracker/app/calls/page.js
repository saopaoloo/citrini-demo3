'use client';

import { useState } from 'react';
import Link from 'next/link';
import { calls, analysts } from '../../data/mock';

function CallRow({ call }) {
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
    <div className="table-row flex items-center py-4 px-4 gap-4">
      <div className="w-28 text-sm text-gray-400">
        {formatDate(call.callDate)}
      </div>
      <Link href={`/analyst/${analyst?.id}`} className="flex items-center gap-2 w-40">
        <img
          src={analyst?.avatar}
          alt={analyst?.name}
          className="w-8 h-8 rounded-full bg-[#2a2a3a]"
        />
        <span className="font-medium hover:text-indigo-400">{analyst?.name}</span>
      </Link>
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
          <span className="text-yellow-400">-</span>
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

export default function CallsPage() {
  const [filter, setFilter] = useState('all');
  const [directionFilter, setDirectionFilter] = useState('all');

  const sortedCalls = [...calls].sort((a, b) =>
    new Date(b.callDate) - new Date(a.callDate)
  );

  const filteredCalls = sortedCalls.filter(call => {
    if (filter !== 'all' && call.status !== filter) return false;
    if (directionFilter !== 'all' && call.direction !== directionFilter) return false;
    return true;
  });

  const openCount = calls.filter(c => c.status === 'OPEN').length;
  const wonCount = calls.filter(c => c.status === 'WON').length;
  const lostCount = calls.filter(c => c.status === 'LOST').length;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">All Calls</h1>
          <p className="text-gray-400 mt-1">
            {calls.length} total calls from all analysts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value">{calls.length}</div>
          <div className="stat-label">Total Calls</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-yellow-400">{openCount}</div>
          <div className="stat-label">Open Positions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-green-400">{wonCount}</div>
          <div className="stat-label">Wins</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-red-400">{lostCount}</div>
          <div className="stat-label">Losses</div>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#3a3a4a]'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('OPEN')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'OPEN' ? 'bg-yellow-600 text-white' : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#3a3a4a]'
            }`}
          >
            Open ({openCount})
          </button>
          <button
            onClick={() => setFilter('WON')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'WON' ? 'bg-green-600 text-white' : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#3a3a4a]'
            }`}
          >
            Won ({wonCount})
          </button>
          <button
            onClick={() => setFilter('LOST')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'LOST' ? 'bg-red-600 text-white' : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#3a3a4a]'
            }`}
          >
            Lost ({lostCount})
          </button>
        </div>

        <div className="border-l border-[#2a2a3a] pl-4 flex gap-2">
          <button
            onClick={() => setDirectionFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              directionFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#3a3a4a]'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setDirectionFilter('BULL')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              directionFilter === 'BULL' ? 'bg-green-600 text-white' : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#3a3a4a]'
            }`}
          >
            Bull
          </button>
          <button
            onClick={() => setDirectionFilter('BEAR')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              directionFilter === 'BEAR' ? 'bg-red-600 text-white' : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#3a3a4a]'
            }`}
          >
            Bear
          </button>
        </div>
      </div>

      <div className="card">
        <div className="space-y-1 -mx-4">
          <div className="flex items-center py-2 px-4 gap-4 text-sm text-gray-400 border-b border-[#2a2a3a]">
            <div className="w-28">Date</div>
            <div className="w-40">Analyst</div>
            <div className="w-20">Asset</div>
            <div className="w-16">Direction</div>
            <div className="flex-1">Thesis</div>
            <div className="w-24 text-right">Prices</div>
            <div className="w-20 text-right">Return</div>
            <div className="w-16 text-center">Result</div>
          </div>
          {filteredCalls.map(call => (
            <CallRow key={call.id} call={call} />
          ))}
        </div>
      </div>
    </div>
  );
}
