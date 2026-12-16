import { CloudCard } from '@/components/CloudCard';
import { EmptyState } from '@/components/EmptyState';
import { getClouds } from '@/lib/clouds/queries';

export async function CloudsList({ rarity }: { rarity: string | null }) {
    const clouds = await getClouds({ rarity });

    if (clouds.length === 0) {
        return (
            <EmptyState
                image="/chmurki/mzyslaw.svg"
                title="Brak chmurek o tej rzadkości"
                description="Wybierz inną rzadkość albo „Wszystkie”."
            />
        );
    }

    return (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {clouds.map((cloud) => (
                <li key={cloud.id}>
                    <CloudCard cloud={cloud} />
                </li>
            ))}
        </ul>
    );
}
