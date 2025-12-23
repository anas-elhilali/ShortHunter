import { YTChannel } from '../types';

export async function fetchTopChannels(): Promise<any[]> {
  const res = await fetch('http://localhost:8000/api/get_top_channels_per_avg_video');
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Failed to fetch top channels: ${res.status} ${res.statusText} ${text}`);
  }

  const json = await res.json();
  return json?.results ?? [];
}
