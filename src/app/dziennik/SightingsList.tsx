import type { Weather } from '@/lib/clouds/schemas';
import { getSightings } from '@/lib/sightings/queries';
import { SightingCard } from './SightingCard';

export async function SightingsList({ weather }: { weather: Weather[] }) {
    const sightings = await getSightings({ weather });
    return (
        <ol className="flex flex-col gap-4">
            {sightings.map((sighting) => (
                <li key={sighting.id}>
                    <SightingCard sighting={sighting} />
                </li>
            ))}
        </ol>
    );
}
