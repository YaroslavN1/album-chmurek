'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Cloud } from '@/lib/clouds/schemas';
import { createSighting } from '@/lib/sightings/actions';
import {
    type SightingFormValues,
    sightingFormSchema,
} from '@/lib/sightings/schemas';
import { todayIso } from '@/lib/utils';

export function AddSightingDialog({ clouds }: { clouds: Cloud[] }) {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState<string>();
    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(sightingFormSchema),
        defaultValues: {
            cloudId: '',
            spottedOn: todayIso(),
            place: '',
            note: '',
        },
    });

    function handleOpenChange(isOpen: boolean) {
        setOpen(isOpen);
        if (!isOpen) {
            reset();
            setMessage(undefined);
        }
    }

    async function onSubmit(values: SightingFormValues) {
        setMessage(undefined);
        const result = await createSighting(values);

        if (result.ok) {
            handleOpenChange(false);
            return;
        }

        for (const [field, error] of Object.entries(result.fieldErrors ?? {})) {
            setError(field as keyof SightingFormValues, { message: error });
        }
        setMessage(result.message);
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button>
                    <PlusIcon aria-hidden />
                    Dodaj obserwację
                </Button>
            </DialogTrigger>

            <DialogContent>
                <DialogTitle>Nowa obserwacja</DialogTitle>
                <DialogDescription>
                    Zapisz, kiedy i gdzie udało się wypatrzyć chmurkę.
                </DialogDescription>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="flex flex-col gap-4"
                >
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="cloudId">Chmurka</Label>
                        <Select
                            id="cloudId"
                            aria-invalid={!!errors.cloudId}
                            aria-describedby="cloudId-error"
                            {...register('cloudId')}
                        >
                            <option value="">Wybierz chmurkę</option>
                            {clouds.map((cloud) => (
                                <option key={cloud.id} value={cloud.id}>
                                    {cloud.name}
                                </option>
                            ))}
                        </Select>
                        {errors.cloudId && (
                            <p
                                id="cloudId-error"
                                className="text-sm text-error"
                            >
                                {errors.cloudId.message}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <Label htmlFor="spottedOn">Data</Label>
                        <Input
                            id="spottedOn"
                            type="date"
                            max={todayIso()}
                            aria-invalid={!!errors.spottedOn}
                            aria-describedby="spottedOn-error"
                            {...register('spottedOn')}
                        />
                        {errors.spottedOn && (
                            <p
                                id="spottedOn-error"
                                className="text-sm text-error"
                            >
                                {errors.spottedOn.message}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <Label htmlFor="place">Miejsce</Label>
                        <Input
                            id="place"
                            aria-invalid={!!errors.place}
                            aria-describedby="place-error"
                            {...register('place')}
                        />
                        {errors.place && (
                            <p id="place-error" className="text-sm text-error">
                                {errors.place.message}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <Label htmlFor="note">Notatka (opcjonalnie)</Label>
                        <Textarea
                            id="note"
                            aria-invalid={!!errors.note}
                            aria-describedby="note-error"
                            {...register('note')}
                        />
                        {errors.note && (
                            <p id="note-error" className="text-sm text-error">
                                {errors.note.message}
                            </p>
                        )}
                    </div>

                    {message && (
                        <p role="alert" className="text-sm text-error">
                            {message}
                        </p>
                    )}

                    <div className="flex justify-end gap-2">
                        <DialogClose asChild>
                            <Button type="button" variant="ghost">
                                Anuluj
                            </Button>
                        </DialogClose>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Zapisywanie…' : 'Zapisz'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
