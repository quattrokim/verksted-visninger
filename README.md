# Verkstedvisninger

Interaktive visninger for TIF VG1 (måleteknikk, maskinering, mekanikk, pneumatikk, elektro), som offline-app på mobil.

Adresse: https://quattrokim.github.io/verksted-visninger/

## Oppdatering

Filene her er generert. Endre originalen, og bygg på nytt med byggeskriptene i det private verktøyrepoet:

1. `py build.py "<12_Visualiseringar>" <denne mappa> v2` (øk versjonen hver gang, ellers beholder telefonene gammel kopi)
2. `py ikon.py <denne mappa>`
3. `py -m http.server 8765 --directory <denne mappa>` og `py test.py`
4. Commit og push. Elevene får ny versjon neste gang de åpner appen med nett.

## Lisens

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.no). Fritt å dele og bearbeide, også i egen undervisning, så lenge kilden oppgis. Visningene er laget for opplæring og erstatter ikke produsentdata, standarder eller faglig vurdering.
