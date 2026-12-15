import 'server-only';
import { z } from 'zod';
import { api } from '@/lib/api';
import { sightingSchema } from './schemas';

export async function getSightings() {
    const body = await api.get('/sightings');
    return z.array(sightingSchema).parse(body);
}
