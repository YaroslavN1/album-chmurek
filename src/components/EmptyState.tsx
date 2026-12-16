import Image from 'next/image';

export function EmptyState({
    image,
    title,
    description,
}: {
    image: string;
    title: string;
    description?: string;
}) {
    return (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
            <Image src={image} alt="" width={165} height={176} />
            <h2 className="text-xl font-bold">{title}</h2>
            {description && (
                <p className="text-on-surface-variant">{description}</p>
            )}
        </div>
    );
}
