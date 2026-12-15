'use client';

import { useRef } from 'react';
import { XIcon } from 'lucide-react';
import { useQueryStates } from 'nuqs';
import { Button } from '@/components/ui/button';
import { type Weather, weatherLabels, WEATHERS } from '@/lib/clouds/schemas';
import { journalSearchParams } from './search-params';

export function WeatherFilter() {
    const [{ pogoda }, setSearchParams] = useQueryStates(journalSearchParams);
    const firstToggleRef = useRef<HTMLButtonElement>(null);

    function toggleWeatherFilter(weather: Weather) {
        const newFilters = pogoda.includes(weather)
            ? pogoda.filter((item) => item !== weather)
            : [...pogoda, weather];

        setSearchParams({
            pogoda: WEATHERS.filter((item) => newFilters.includes(item)),
        });
    }

    function clearWeatherFilters() {
        setSearchParams({ pogoda: [] });
        firstToggleRef.current?.focus();
    }

    return (
        <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">Pogoda</legend>
            {WEATHERS.map((weather, index) => {
                const isPressed = pogoda.includes(weather);
                return (
                    <Button
                        key={weather}
                        ref={index === 0 ? firstToggleRef : undefined}
                        size="sm"
                        variant={isPressed ? 'primary' : 'outline'}
                        aria-pressed={isPressed}
                        onClick={() => toggleWeatherFilter(weather)}
                    >
                        {weatherLabels[weather]}
                    </Button>
                );
            })}

            {pogoda.length > 0 && (
                <Button size="sm" variant="ghost" onClick={clearWeatherFilters}>
                    <XIcon aria-hidden />
                    Wyczyść
                </Button>
            )}
        </fieldset>
    );
}
