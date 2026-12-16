export function SightingsListSkeleton() {
    return (
        <div className="flex flex-col gap-4" aria-busy>
            <span className="sr-only">Ładowanie obserwacji</span>
            {Array.from({ length: 8 }, (_, index) => (
                <div
                    key={index}
                    className="h-36 animate-pulse rounded-3xl bg-surface-container-variant"
                />
            ))}
        </div>
    );
}
