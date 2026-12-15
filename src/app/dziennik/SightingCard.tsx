import Image from 'next/image';
import { RarityBadge } from '@/components/RarityBadge';
import type { Sighting } from '@/lib/sightings/schemas';
import { formatDate } from '@/lib/utils';

export function SightingCard({ sighting }: { sighting: Sighting }) {
    const { cloud } = sighting;

    return (
        <article className="flex gap-4 rounded-3xl border-2 border-outline-variant bg-surface-container p-4">
            <Image
                src={cloud.imageUrl}
                alt=""
                width={220}
                height={235}
                className="h-auto w-16 shrink-0 self-start md:w-20"
            />
            <div className="flex min-w-0 flex-col items-start gap-1">
                <h2 className="text-lg font-bold">{cloud.name}</h2>
                <RarityBadge rarity={cloud.rarity} />
                <p className="text-sm text-on-surface-variant">
                    <time dateTime={sighting.spottedOn}>
                        {formatDate(sighting.spottedOn)}
                    </time>
                    {', '}
                    {sighting.place}
                </p>
                {sighting.note && <p>{sighting.note}</p>}
            </div>
        </article>
    );
}
