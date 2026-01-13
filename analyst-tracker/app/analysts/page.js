'use client';

import Link from 'next/link';
import { analysts } from '../../data/mock';

function AnalystCard({ analyst }) {
  const isPositive = analyst.hypotheticalPnl >= 0;

  return (
    <Link href={`/analyst/${analyst.id}`} className="card hover:border-indigo-500/50 transition-colors">
      <div className="flex items-start gap-4 mb-4">
        <img
          src={analyst.avatar}
          alt={analyst.name}
          className="w-14 h-14 rounded-full bg-[#2a2a3a]"
        />
        <div className="flex-1">
          <h3 className="font-bold text-lg">{analyst.name}</h3>
          <p className="text-sm text-gray-400 line-clamp-2">{analyst.bio}</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {analyst.tags.map(tag => (
          <span key={tag} className="badge bg-[#2a2a3a] text-gray-300">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 text-center border-t border-[#2a2a3a] pt-4">
        <div>
          <div className="text-2xl font-bold">{analyst.accuracyPct.toFixed(0)}%</div>
          <div className="text-xs text-gray-400">Accuracy</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{analyst.totalCalls}</div>
          <div className="text-xs text-gray-400">Calls</div>
        </div>
        <div>
          <div className={`text-2xl font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}${analyst.hypotheticalPnl.toFixed(0)}
          </div>
          <div className="text-xs text-gray-400">P&L ($100)</div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-[#2a2a3a] flex items-center justify-between">
        <span className="text-sm text-gray-400">Current streak:</span>
        {analyst.streak > 0 ? (
          <span className="badge badge-bull">{analyst.streak} wins</span>
        ) : analyst.streak < 0 ? (
          <span className="badge badge-bear">{Math.abs(analyst.streak)} losses</span>
        ) : (
          <span className="badge badge-neutral">-</span>
        )}
      </div>
    </Link>
  );
}

export default function AnalystsPage() {
  const sortedAnalysts = [...analysts].sort((a, b) => b.accuracyPct - a.accuracyPct);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">All Analysts</h1>
        <p className="text-gray-400 mt-1">
          {analysts.length} newsletter analysts tracked
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedAnalysts.map(analyst => (
          <AnalystCard key={analyst.id} analyst={analyst} />
        ))}
      </div>
    </div>
  );
}
