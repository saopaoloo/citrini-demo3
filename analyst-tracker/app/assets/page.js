'use client';

import Link from 'next/link';
import { getAssetSentiment, getCallsByAsset, analysts } from '../../data/mock';

function SentimentBar({ bullCount, bearCount }) {
  const total = bullCount + bearCount;
  const bullPct = (bullCount / total) * 100;

  return (
    <div className="h-3 rounded-full overflow-hidden flex bg-[#2a2a3a] w-full">
      <div className="bg-green-500" style={{ width: `${bullPct}%` }} />
    </div>
  );
}

function AssetCard({ sentiment }) {
  const calls = getCallsByAsset(sentiment.asset);
  const openCalls = calls.filter(c => c.status === 'OPEN');
  const closedCalls = calls.filter(c => c.status !== 'OPEN');
  const winRate = closedCalls.length > 0
    ? (closedCalls.filter(c => c.status === 'WON').length / closedCalls.length) * 100
    : 0;

  return (
    <Link href={`/asset/${sentiment.asset}`} className="card hover:border-indigo-500/50 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold">{sentiment.asset}</h3>
          <p className="text-sm text-gray-400">{sentiment.assetName}</p>
        </div>
        <span className={`badge text-sm ${
          sentiment.overall === 'BULLISH' ? 'badge-bull' :
          sentiment.overall === 'BEARISH' ? 'badge-bear' :
          'badge-neutral'
        }`}>
          {sentiment.overall}
        </span>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-green-400">{sentiment.bullCount} Bull</span>
          <span className="text-red-400">{sentiment.bearCount} Bear</span>
        </div>
        <SentimentBar bullCount={sentiment.bullCount} bearCount={sentiment.bearCount} />
      </div>

      <div className="grid grid-cols-3 gap-4 text-center border-t border-[#2a2a3a] pt-4">
        <div>
          <div className="text-xl font-bold">{calls.length}</div>
          <div className="text-xs text-gray-400">Total Calls</div>
        </div>
        <div>
          <div className="text-xl font-bold text-yellow-400">{openCalls.length}</div>
          <div className="text-xs text-gray-400">Open</div>
        </div>
        <div>
          <div className="text-xl font-bold">{winRate.toFixed(0)}%</div>
          <div className="text-xs text-gray-400">Win Rate</div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-[#2a2a3a]">
        <div className="text-xs text-gray-400 mb-2">Analysts covering:</div>
        <div className="flex -space-x-2">
          {sentiment.analysts.slice(0, 5).map(name => {
            const analyst = analysts.find(a => a.name === name);
            return (
              <img
                key={name}
                src={analyst?.avatar}
                alt={name}
                title={name}
                className="w-8 h-8 rounded-full border-2 border-[#1a1a24] bg-[#2a2a3a]"
              />
            );
          })}
          {sentiment.analysts.length > 5 && (
            <div className="w-8 h-8 rounded-full border-2 border-[#1a1a24] bg-[#2a2a3a] flex items-center justify-center text-xs">
              +{sentiment.analysts.length - 5}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function AssetsPage() {
  const assetSentiment = getAssetSentiment();

  const bullish = assetSentiment.filter(s => s.overall === 'BULLISH');
  const bearish = assetSentiment.filter(s => s.overall === 'BEARISH');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Assets</h1>
        <p className="text-gray-400 mt-1">
          Sentiment and calls across {assetSentiment.length} assets
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-value">{assetSentiment.length}</div>
          <div className="stat-label">Assets Tracked</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-green-400">{bullish.length}</div>
          <div className="stat-label">Bullish Consensus</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-red-400">{bearish.length}</div>
          <div className="stat-label">Bearish Consensus</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{assetSentiment.reduce((sum, s) => sum + s.bullCount + s.bearCount, 0)}</div>
          <div className="stat-label">Total Calls</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assetSentiment.map(sentiment => (
          <AssetCard key={sentiment.asset} sentiment={sentiment} />
        ))}
      </div>
    </div>
  );
}
