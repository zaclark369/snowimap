# Functionality Roadmap & Missing Features

Although the foundational code is in place, the map currently displays a generic
world basemap with *no real terrain detail* and the UI controls (hillshade,
avalanche, analysis) mostly toggle empty layers or dummy data. To progress from
this prototype to a usable backcountry tool we need to add the following features:

1. **Detailed terrain visualization**
   * switch to a style or data source that includes elevation/DEM (e.g. Mapbox
     Terrain-RGB, OpenTopoMap with vector terrain).
   * compute and render slope/aspect for the entire visible area, not just points.
   * optionally create a colored heatmap or hillshade overlay that responds to
     zoom/region.

2. **Interactive measurement tools**
   * allow users to draw lines/polygons to measure distance, area, or profile.
   * display elevation profile along drawn path using server `elevation-grid`.

3. **Avalanche forecast integration**
   * connect to real forecast feeds (e.g. Swiss SLF, CAIC) instead of dummy
     polygon.
   * parse provider-specific formats and transform to GeoJSON with danger level
     attributes.
   * periodically refresh and cache data for offline use.

4. **Offline maps & elevation data**
   * implement a mechanism to download tile packages (MBTiles) and store DEM
     grids locally.
   * modify backend to serve cached tiles when offline; provide UI to manage
     offline regions.

5. **User account & sync**
   * authenticate users to save favourite areas, cached regions, and custom
     overlay settings.
   * sync between devices when online.

6. **UX enhancements**
   * show current altitude, slope, aspect in a persistent info panel as the
     user moves the map.
   * improve control layout and mobile responsiveness.
   * provide warnings when services are offline or data is stale.

7. **Performance**
   * implement vector tiling for analysis points and avalanche polygons.
   * debounce network requests on map move/zoom.

## Why the current map is plain

The sample style (`https://demotiles.maplibre.org/style.json`) used up to now is
intentionally minimalist—it contains only OSM roads and labels with no elevation
information. The hillshade layer we added is raster imagery that may not render
until zoomed in, and the avalanche data is a small hardcoded polygon, so visually
there is "no terrain".

To see terrain you must choose a style/source that includes elevation, or
subscribe to a terrain API. Until that is done the map will look flat even though
our analysis code works on click events.

## Caching this work
The above items should be tackled **after** tests, documentation, and security
are more complete. For now they are documented in this file so we can refer
to them later when prioritizing development.

Once we begin development on any of these features, each should be a separate
feature branch with corresponding tests and documentation updates.
