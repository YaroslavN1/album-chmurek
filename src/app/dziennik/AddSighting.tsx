import { getClouds } from '@/lib/clouds/queries';
import { AddSightingDialog } from './AddSightingDialog';

export async function AddSighting() {
    const clouds = await getClouds({ rarity: null });
    return <AddSightingDialog clouds={clouds} />;
}
