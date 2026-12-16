import { z } from 'zod';
import { raritySchema, weatherSchema } from '@/lib/clouds/schemas';
import { todayIso } from '@/lib/utils';

const sightingCloudSchema = z
    .object({
        id: z.string(),
        name: z.string(),
        rarity: raritySchema,
        weather: weatherSchema,
        image_url: z.string(),
    })
    .transform(({ image_url, ...rest }) => ({ ...rest, imageUrl: image_url }));

export const sightingSchema = z
    .object({
        id: z.number().int(),
        cloud: sightingCloudSchema,
        spotted_on: z.iso.date(),
        place: z.string(),
        note: z.string().nullable(),
        created_at: z.iso.datetime(),
    })
    .transform(({ spotted_on, created_at, ...rest }) => ({
        ...rest,
        spottedOn: spotted_on,
        createdAt: created_at,
    }));

export type Sighting = z.infer<typeof sightingSchema>;

export const sightingFormSchema = z.object({
    cloudId: z.string().min(1, 'Wybierz chmurkę'),
    spottedOn: z.iso
        .date('Podaj datę')
        .refine(
            (date) => date <= todayIso(),
            'Data nie może być w przyszłości',
        ),
    place: z
        .string()
        .trim()
        .min(1, 'Podaj miejsce')
        .max(80, 'Nazwa miejsca może mieć najwyżej 80 znaków'),
    note: z.string().trim().max(500, 'Notatka może mieć najwyżej 500 znaków'),
});

export type SightingFormValues = z.infer<typeof sightingFormSchema>;
