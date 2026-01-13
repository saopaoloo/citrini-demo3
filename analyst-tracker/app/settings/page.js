'use client';

import { useState } from 'react';
import { emailDigest, analysts } from '../../data/mock';

export default function SettingsPage() {
  const [emailConnected, setEmailConnected] = useState(false);
  const [digestFrequency, setDigestFrequency] = useState('every_2_days');
  const [digestEmail, setDigestEmail] = useState('');

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-400 mt-1">Configure email monitoring and digest preferences</p>
      </div>

      {/* Email Connection */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">Email Connection</h2>
        <p className="text-gray-400 mb-6">
          Connect your email to automatically monitor newsletters from your tracked analysts.
        </p>

        {!emailConnected ? (
          <div className="space-y-4">
            <button
              onClick={() => setEmailConnected(true)}
              className="flex items-center gap-3 bg-white text-gray-900 font-medium py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Connect Gmail
            </button>
            <p className="text-sm text-gray-500">
              We only read emails from your tracked analyst addresses. Your data is never shared.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-green-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Gmail connected
            </div>
            <button
              onClick={() => setEmailConnected(false)}
              className="text-sm text-red-400 hover:underline"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>

      {/* Tracked Emails */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">Tracked Newsletter Emails</h2>
        <p className="text-gray-400 mb-6">
          These email addresses will be monitored for new trading calls.
        </p>

        <div className="space-y-3">
          {analysts.map(analyst => (
            <div key={analyst.id} className="flex items-center justify-between py-3 border-b border-[#2a2a3a] last:border-0">
              <div className="flex items-center gap-3">
                <img
                  src={analyst.avatar}
                  alt={analyst.name}
                  className="w-10 h-10 rounded-full bg-[#2a2a3a]"
                />
                <div>
                  <div className="font-medium">{analyst.name}</div>
                  <div className="text-sm text-gray-400">{analyst.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="badge badge-bull">Active</span>
                <button className="text-gray-400 hover:text-red-400 p-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-[#2a2a3a]">
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Add new newsletter email..."
              className="flex-1 bg-[#2a2a3a] border border-[#3a3a4a] rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
            <button className="btn-primary">Add</button>
          </div>
        </div>
      </div>

      {/* Email Digest */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">Email Digest</h2>
        <p className="text-gray-400 mb-6">
          Receive a summarized digest of all new calls and sentiment updates.
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Frequency</label>
            <div className="flex gap-3">
              {[
                { value: 'daily', label: 'Daily' },
                { value: 'every_2_days', label: 'Every 2 Days' },
                { value: 'weekly', label: 'Weekly' },
                { value: 'off', label: 'Off' },
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => setDigestFrequency(option.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    digestFrequency === option.value
                      ? 'bg-indigo-600 text-white'
                      : 'bg-[#2a2a3a] text-gray-300 hover:bg-[#3a3a4a]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Send digest to</label>
            <input
              type="email"
              value={digestEmail}
              onChange={(e) => setDigestEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full max-w-md bg-[#2a2a3a] border border-[#3a3a4a] rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="bg-[#12121a] rounded-lg p-4">
            <h3 className="font-medium mb-2">Digest includes:</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>• New calls from all tracked analysts</li>
              <li>• Bull/Bear sentiment summary by asset</li>
              <li>• Overall market sentiment</li>
              <li>• Call outcomes (wins/losses) since last digest</li>
              <li>• Link to full dashboard</li>
            </ul>
          </div>
        </div>
      </div>

      {/* AI Parsing */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">AI Call Detection</h2>
        <p className="text-gray-400 mb-6">
          Configure how we parse trading calls from newsletter emails.
        </p>

        <div className="space-y-4">
          <label className="flex items-center justify-between py-3 border-b border-[#2a2a3a]">
            <div>
              <div className="font-medium">Auto-detect entry prices</div>
              <div className="text-sm text-gray-400">Extract price levels mentioned in emails</div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-[#2a2a3a] border-[#3a3a4a]" />
          </label>

          <label className="flex items-center justify-between py-3 border-b border-[#2a2a3a]">
            <div>
              <div className="font-medium">Require explicit direction</div>
              <div className="text-sm text-gray-400">Only log calls with clear bullish/bearish language</div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-[#2a2a3a] border-[#3a3a4a]" />
          </label>

          <label className="flex items-center justify-between py-3">
            <div>
              <div className="font-medium">Manual review mode</div>
              <div className="text-sm text-gray-400">Review detected calls before adding to tracker</div>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded bg-[#2a2a3a] border-[#3a3a4a]" />
          </label>
        </div>
      </div>

      <div className="flex gap-4">
        <button className="btn-primary">Save Settings</button>
        <button className="btn-secondary">Cancel</button>
      </div>
    </div>
  );
}
