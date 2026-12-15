import type { Metadata } from 'next';
import { getSightings } from '@/lib/sightings/queries';
import { SightingCard } from './SightingCard';

export const metadata: Metadata = { title: 'Dziennik' };

export default async function JournalPage() {
    const sightings = await getSightings();

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Dziennik</h1>
                <p className="text-on-surface-variant">
                    Chmurki wypatrzone na niebie
                </p>
            </div>

            <ol className="flex flex-col gap-4">
                {sightings.map((sighting) => (
                    <li key={sighting.id}>
                        <SightingCard sighting={sighting} />
                    </li>
                ))}
            </ol>
        </div>
    );
}
