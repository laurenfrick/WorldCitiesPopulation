# World Cities by Population: 3D Scene with Class Breaks Renderer

An interactive 3D web map of world cities, symbolized by population. City points are drawn on a 3D scene with a dark gray basemap and global elevation. Each point's size and color are graduated by population using a class breaks renderer. Data is loaded live from a REST service.

**Live map:** `https://laurenfrick.github.io/WorldCitiesPopulation/` *(replace after enabling GitHub Pages)*

- **Author:** Lauren Frick
- **Context:** Coursework for the Penn State Geospatial Programming and Web Map Development Graduate Certificate

<!-- Add a screenshot: save it as images/screenshot.png, then uncomment the line below.
![Screenshot of the World Cities 3D scene](images/screenshot.png)
-->

## Project goals

1. Build an interactive web map using a 3D scene (`SceneView`) with a vector basemap and terrain.
2. Consume feature content from an ArcGIS REST API (a hosted feature layer) rather than a local data file.
3. Symbolize the layer with a `ClassBreaksRenderer`, which assigns graduated symbol size and color from a numeric field (here, city population).

## Features

- 3D globe-style scene with the Dark Gray Canvas vector basemap and `world-elevation` ground, opening on a tilted, rotated camera view
- Seven population classes with graduated symbol size (3 to 15 points) and a sequential blue color ramp
- Click popups showing the city name and population, formatted with a thousands separator
- Legend titled "World Cities by Population" in the bottom-left of the view

## Data source

- **Service:** Esri `SampleWorldCities`, layer 0 (Cities): [`https://sampleserver6.arcgisonline.com/arcgis/rest/services/SampleWorldCities/MapServer/0`](https://sampleserver6.arcgisonline.com/arcgis/rest/services/SampleWorldCities/MapServer/0)
- **Fields used:** `CITY_NAME` (string) and `POP` (integer, city population)
- This is a sample service hosted by Esri for demonstration. Its availability and content are controlled by Esri and are not guaranteed.

## Technologies

- [ArcGIS Maps SDK for JavaScript](https://developers.arcgis.com/javascript/latest/) 4.34, loaded from the Esri CDN with the AMD `require()` loader
- Modules used: `Map`, `SceneView`, `Camera`, `FeatureLayer`, `ClassBreaksRenderer`, `PointSymbol3D`, `IconSymbol3DLayer`, and `Legend`
- HTML and JavaScript only, with no build step

## How it works

1. **Map and scene.** A `Map` is created with the `dark-gray-vector` basemap and `world-elevation` ground. A `SceneView` renders it in 3D with a `Camera` set by position (longitude, latitude, elevation in meters), heading, and tilt.
2. **Renderer.** A `ClassBreaksRenderer` is configured on the `POP` field. A helper function, `addClass()`, builds each class from a minimum value, maximum value, color, size, and label. Each class uses a `PointSymbol3D` containing a circular `IconSymbol3DLayer` with a white 1-point outline.
3. **Layer.** A `FeatureLayer` points at the REST endpoint above, with the renderer and a popup template attached.
4. **Popup.** The template uses the `{CITY_NAME}` and `{POP}` field tokens, and `POP` is formatted with a digit separator and no decimal places.
5. **Legend.** A `Legend` widget is bound to the view and the city layer and placed in the bottom-left corner.

### Population classes

| Class (population) | Symbol size | Color |
|---|---|---|
| Less than 50k | 3 | `#eff3ff` |
| 50k - 100k | 5 | `#c6dbef` |
| 100k - 250k | 7 | `#9ecae1` |
| 250k - 500k | 9 | `#6baed6` |
| 500k - 1 million | 11 | `#4292c6` |
| 1 - 5 million | 13 | `#2171b5` |
| 5 million and greater | 15 | `#084594` |

The color ramp is the seven-class sequential Blues scheme from [ColorBrewer](https://colorbrewer2.org/#type=sequential&scheme=Blues&n=7). Larger and darker symbols represent larger cities, so size and color reinforce the same variable. Light symbols with white outlines stay visible against the dark basemap.

## Repository structure

```
index.html              Page, SDK references, and view container
worldCitiesScript.js    Scene, renderer, layer, popup, and legend code
README.md               This file
```

## Running locally

Serve the folder over HTTP rather than opening the file directly:

```
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Known issues and planned updates

- **SDK version.** The project is pinned to version 4.34, the last 4.x release. Esri has deprecated AMD `require()` and widgets as of version 5.0 and has said `require()` will be removed in 6.0. A planned update is to migrate to version 6 of the SDK, which will involve:
  - replacing `require()` with `$arcgis.import()` and the single CDN module script,
  - replacing the `Legend` widget with the `arcgis-legend` component, and
  - testing the scene and renderer code against the breaking changes listed in the [release notes](https://developers.arcgis.com/javascript/latest/release-notes/).
- **Basemap.** `dark-gray-vector` is a legacy basemap ID. It does not require an API key, but Esri's current basemap styles do.
- **Data dependency.** The map depends on the Esri sample service being available.

## References

- [ArcGIS Maps SDK for JavaScript documentation](https://developers.arcgis.com/javascript/latest/)
- [ClassBreaksRenderer](https://developers.arcgis.com/javascript/latest/api-reference/esri-renderers-ClassBreaksRenderer.html)
- [SceneView](https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html)
- [FeatureLayer](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html)
- [Programming patterns guide](https://developers.arcgis.com/javascript/latest/programming-patterns/)
