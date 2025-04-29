import { fetchLaunches } from '../services/launchesService';
import { Launch } from '../types/Launch';
import { LaunchCard } from './launches/LaunchCard';

export default async function HomePage() {
  const launches = await fetchLaunches();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">SpaceX Launches</h1>
      <div className="grid grid-cols-2 gap-4">
        {launches.slice(0, 20).map((launch: Launch) => (
          <LaunchCard key={launch.id} id={launch.id} name={launch.name} />
        ))}
      </div>
    </div>
  );
}
