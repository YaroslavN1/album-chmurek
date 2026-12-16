import { EmptyState } from '@/components/EmptyState';
import type { Weather } from '@/lib/clouds/schemas';
import { getSightings } from '@/lib/sightings/queries';
import { SightingCard } from './SightingCard';

export async function SightingsList({ weather }: { weather: Weather[] }) {
    const sightings = await getSightings({ weather });
    if (sightings.length === 0) {
        return weather.length > 0 ? (
            <EmptyState
                image="/chmurki/mzyslaw.svg"
                title="Brak obserwacji dla wybranej pogody"
                description="Zmień filtr albo wyczyść go, żeby zobaczyć wszystkie obserwacje."
            />
        ) : (
            <EmptyState
                image="/chmurki/mgielka.svg"
                title="Dziennik jest jeszcze pusty"
                description="Na pewno niedługo zjawi się któraś chmurka."
            />
        );
    }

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
