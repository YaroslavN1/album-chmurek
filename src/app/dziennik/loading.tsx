export default function JournalLoading() {
    return (
        <div className="flex flex-col gap-6" aria-busy>
            <span className="sr-only">Ładowanie dziennika</span>
            <div className="h-10 w-48 animate-pulse rounded-full bg-surface-container-variant" />
            <div className="h-8 w-80 max-w-full animate-pulse rounded-full bg-surface-container-variant" />
            <div className="flex flex-col gap-4">
                {Array.from({ length: 8 }, (_, index) => (
                    <div
                        key={index}
                        className="h-36 animate-pulse rounded-3xl bg-surface-container-variant"
                    />
                ))}
            </div>
        </div>
    );
}
