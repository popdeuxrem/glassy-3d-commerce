'use client';

import { useEffect, useState } from 'react';
import { ResponsiveArea } from '@nivo/area';
import { ResponsiveStream } from '@nivo/stream';

export default function Page() {
  const [data, setData] = useState<any[]>([]);
  const [mode, setMode] = useState<'stacked' | 'stream'>('stacked');

  useEffect(() => {
    fetch('/api/analytics/jobs-by-provider-day')
      .then((res) => res.json())
      .then((json) => setData(json.providers));
  }, []);

  const Chart = mode === 'stacked' ? ResponsiveArea : ResponsiveStream;

  return (
    <main className="p-6 max-w-6xl mx-auto text-white">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Job Volume by Provider</h1>
        <div className="text-sm flex gap-2">
          <label>Mode:</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as 'stacked' | 'stream')}
            className="bg-glass text-white px-2 py-1 rounded"
          >
            <option value="stacked">Stacked</option>
            <option value="stream">Stream</option>
          </select>
        </div>
      </div>
      <div className="bg-glass rounded-xl p-4 h-[420px]">
        <Chart
          data={data}
          keys={data.map((s) => s.id)}
          indexBy="x"
          margin={{ top: 10, right: 40, bottom: 50, left: 40 }}
          axisBottom={{
            tickRotation: -45,
            legend: 'Date',
            legendOffset: 36,
            legendPosition: 'middle',
          }}
          axisLeft={{
            legend: 'Jobs',
            legendOffset: -30,
            legendPosition: 'middle',
          }}
          colors={{ scheme: 'nivo' }}
          curve="monotoneX"
          enableGridX={false}
          enableGridY={true}
          theme={{
            axis: {
              ticks: {
                text: { fill: '#fff' },
              },
              legend: {
                text: { fill: '#fff' },
              },
            },
            grid: {
              line: { stroke: '#444', strokeDasharray: '2 2' },
            },
          }}
          tooltip={({ id, value, indexValue }) => (
            <div className="text-sm px-2 py-1 rounded bg-white/10 border border-white/20 backdrop-blur">
              {id} on {indexValue}: <strong>{value}</strong>
            </div>
          )}
        />
      </div>
    </main>
  );
}