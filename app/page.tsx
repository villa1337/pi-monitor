'use client';

import { useState, useEffect } from 'react';

interface Stats {
  cpu: number;
  memory: { used: number; total: number; percent: number };
  disk: { used: number; total: number; percent: number };
  network: { sent: number; recv: number };
  uptime: number;
}

export default function Home() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string>('');
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${API_URL}/stats`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setStats(data);
        setError('');
      } catch (err) {
        setError('Unable to connect to Pi');
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 2000);
    return () => clearInterval(interval);
  }, [API_URL]);

  const formatBytes = (bytes: number) => {
    const gb = bytes / (1024 ** 3);
    return gb.toFixed(2) + ' GB';
  };

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${mins}m`;
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400 text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-8">Raspberry Pi Monitor</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
        {/* CPU */}
        <div className="border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">CPU Usage</h2>
          <div className="text-5xl font-bold mb-2">{stats.cpu.toFixed(1)}%</div>
          <div className="w-full bg-gray-800 rounded-full h-3">
            <div 
              className="bg-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${stats.cpu}%` }}
            />
          </div>
        </div>

        {/* Memory */}
        <div className="border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-green-400">Memory</h2>
          <div className="text-5xl font-bold mb-2">{stats.memory.percent.toFixed(1)}%</div>
          <div className="text-sm text-gray-400 mb-2">
            {formatBytes(stats.memory.used)} / {formatBytes(stats.memory.total)}
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3">
            <div 
              className="bg-green-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${stats.memory.percent}%` }}
            />
          </div>
        </div>

        {/* Disk */}
        <div className="border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">Disk Space</h2>
          <div className="text-5xl font-bold mb-2">{stats.disk.percent.toFixed(1)}%</div>
          <div className="text-sm text-gray-400 mb-2">
            {formatBytes(stats.disk.used)} / {formatBytes(stats.disk.total)}
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3">
            <div 
              className="bg-yellow-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${stats.disk.percent}%` }}
            />
          </div>
        </div>

        {/* Network */}
        <div className="border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-purple-400">Network</h2>
          <div className="space-y-2">
            <div>
              <div className="text-sm text-gray-400">Sent</div>
              <div className="text-2xl font-bold">{formatBytes(stats.network.sent)}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Received</div>
              <div className="text-2xl font-bold">{formatBytes(stats.network.recv)}</div>
            </div>
          </div>
        </div>

        {/* Uptime */}
        <div className="border border-gray-700 rounded-lg p-6 md:col-span-2">
          <h2 className="text-xl font-semibold mb-4 text-cyan-400">Uptime</h2>
          <div className="text-3xl font-bold">{formatUptime(stats.uptime)}</div>
        </div>
      </div>
    </div>
  );
}
