export function CloudsListSkeleton() {
    return (
        <div
            className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
            aria-busy
        >
            <span className="sr-only">Ładowanie kolekcji</span>
            {Array.from({ length: 8 }, (_, index) => (
                <div
                    key={index}
                    className="h-56 animate-pulse rounded-3xl bg-surface-container-variant"
                />
            ))}
        </div>
    );
}
