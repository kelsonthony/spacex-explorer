import { Launch } from '../types/Launch';

export async function fetchLaunches(): Promise<Launch[]> {
  const response = await fetch('https://api.spacexdata.com/v5/launches');
  if (!response.ok) throw new Error('Failed to fetch launches');
  const data = await response.json();
  return data as Launch[];
}
