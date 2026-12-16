# Błędy w kodzie startowym

Każdy błąd, który znajdziesz, opisz tu jako osobny punkt w formacie Conventional Comments (CONVENTIONS §7): gdzie jest (plik i linia w kodzie startowym), co jest nie tak i dlaczego. Pod spodem podaj commit z poprawką albo napisz, dlaczego jej nie robisz. Możesz pisać po polsku albo po angielsku.

Przykład:

```
issue (blocking): `src/app/przyklad/page.tsx:12` The list drops its last item because the loop stops one step early.

Poprawka: fix(przyklad): include the last item
```

## Znalezione błędy

```
issue (blocking): `src/app/kolekcja/RarityFilter.tsx:11` After clicking one of the filters button on a "Kolekcja" page results are not refreshed

Poprawka: fix(nuqs): re-render server components on URL updates
```

```
issue (blocking): `src/lib/api.ts:22-24` Filters on a 'Dziennik' page can't be multi-selected due to array query params being sent as one comma-joined value (`String(['sunny', 'rainy'])` → `weather=sunny,rainy`) and not as repeated keys/values. Another issue is empty array [] which could be sent as key/no-value: `weather=`.

Poprawka: fix(api): send array query params as repeated keys
```

```
issue (non-blocking): `src/app/kolekcja/loading.tsx` The collection skeleton also applies to the nested `[id]` route, so opening a cloud's details shows a grid skeleton that doesn't match the page, and screen readers announce "Ładowanie kolekcji" instead of a message about the details.

Poprawka: fix(kolekcja): add matching skeleton for cloud details
```

```
issue (blocking): `src/lib/session/role.ts:18` when role isn't chosen currently it defaults to 'observer', but should be 'guest' "README.md:30"

Poprawka: fix(session): set default role to 'guest'
```

```
issue (non-blocking): `src/components/ui/dialog.tsx:28` Dialog's close button is just an icon and doesn't have a name. It needs separate name for screen readers.

Poprawka: fix(ui): add accessible name to dialog close button
```

```
issue (non-blocking): `src/components/Header.tsx:12` On screens narrower than about 490 px the header doesn't fit and the whole page scrolls to the left. The app should work from 360 px.

Poprawka: fix(header): prevent overflow on narrow header
```

```
issue (non-blocking): `src/app/kolekcja/search-params.ts:4` Rarity value from the URL is passed to the API without checking. An unknown value like `?rzadkosc=abc` shows the error page instead of the collection.

Poprawka: fix(kolekcja): ignore unknown rarity in URL
```

```
issue (non-blocking): `src/components/CloudCard.tsx:18` The image's alt repeats the cloud's name, which is already in the heading. Screen readers read each card as "Chmurbert Chmurbert Legendarna".

Poprawka: fix(ui): avoid repeating cloud name on collection cards
```
