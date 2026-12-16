'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { api, ApiError } from '@/lib/api';
import { getRole } from '@/lib/session/role';
import { sightingFormSchema, type SightingFormValues } from './schemas';

type FieldName = keyof SightingFormValues;

export type ActionResult =
    | { ok: true }
    | {
          ok: false;
          fieldErrors?: Partial<Record<FieldName, string>>;
          message?: string;
      };

const validationErrorSchema = z.object({
    detail: z.array(z.object({ type: z.string(), loc: z.array(z.string()) })),
});

const formFieldNames: Record<string, FieldName> = {
    cloud_id: 'cloudId',
    spotted_on: 'spottedOn',
    place: 'place',
    note: 'note',
};

const errorMessages: Record<string, string> = {
    missing: 'To pole jest wymagane',
    unknown_cloud: 'Taka chmurka nie istnieje',
    date_parsing: 'Data nie jest poprawna',
    date_in_future: 'Data nie może być w przyszłości',
    string_too_long: 'Ten tekst jest za długi',
    already_spotted: 'Ta chmurka ma już obserwację z tego dnia',
};

function mapApiErrors(body: unknown) {
    const parsed = validationErrorSchema.safeParse(body);
    if (!parsed.success) return undefined;

    const fieldErrors: Partial<Record<FieldName, string>> = {};
    for (const issue of parsed.data.detail) {
        const apiFieldName = issue.loc[1];
        const formFieldName = formFieldNames[apiFieldName];
        const errorMessage = errorMessages[issue.type] ?? 'Niepoprawna wartość';
        if (formFieldName) fieldErrors[formFieldName] = errorMessage;
    }
    return fieldErrors;
}

export async function createSighting(
    values: SightingFormValues,
): Promise<ActionResult> {
    if ((await getRole()) !== 'observer') {
        return {
            ok: false,
            message: 'Tylko Obserwator może dodawać obserwacje.',
        };
    }

    const parsedFormFields = sightingFormSchema.safeParse(values);
    if (!parsedFormFields.success) {
        return { ok: false, message: 'Formularz zawiera niepoprawne dane.' };
    }

    const { cloudId, spottedOn, place, note } = parsedFormFields.data;
    try {
        await api.post('/sightings', {
            cloud_id: cloudId,
            spotted_on: spottedOn,
            place,
            note,
        });
    } catch (error) {
        if (error instanceof ApiError && error.status === 422) {
            const fieldErrors = mapApiErrors(error.body);
            if (fieldErrors) return { ok: false, fieldErrors };
        }

        return {
            ok: false,
            message: 'Nie udało się zapisać obserwacji. Spróbuj ponownie.',
        };
    }

    revalidatePath('/dziennik');
    return { ok: true };
}
