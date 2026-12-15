import type { Metadata } from 'next';
import { Suspense } from 'react';
import { loadJournalSearchParams } from './search-params';
import { SightingsList } from './SightingsList';
import { SightingsListSkeleton } from './SightingsListSkeleton';
import { WeatherFilter } from './WeatherFilter';

export const metadata: Metadata = { title: 'Dziennik' };

export default async function JournalPage({
    searchParams,
}: PageProps<'/dziennik'>) {
    const { pogoda } = await loadJournalSearchParams(searchParams);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Dziennik</h1>
                <p className="text-on-surface-variant">
                    Chmurki wypatrzone na niebie
                </p>
            </div>

            <WeatherFilter />
            <Suspense key={pogoda.join()} fallback={<SightingsListSkeleton />}>
                <SightingsList weather={pogoda} />
            </Suspense>
        </div>
    );
}
