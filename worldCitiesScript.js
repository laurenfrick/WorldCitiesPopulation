require([
  "esri/Map",
  "esri/views/SceneView",
  "esri/Camera",
  "esri/layers/FeatureLayer",
  "esri/renderers/ClassBreaksRenderer",
  "esri/symbols/PointSymbol3D",
  "esri/symbols/IconSymbol3DLayer", 
  "esri/widgets/Legend"
], (
  Map,
  SceneView,
  Camera,
  FeatureLayer,
  ClassBreaksRenderer,
  PointSymbol3D,
  IconSymbol3DLayer,
  Legend
) => {
  const map = new Map({
    basemap: "dark-gray-vector",
    ground: "world-elevation"
  });

  const view = new SceneView({
    container: "viewDiv",
    map: map,
    camera: new Camera({
      position: [-13.809, -23.5594, 5214758],
      heading: 33,
      tilt: 27
    })
  });

  const cityRenderer = new ClassBreaksRenderer({
    field: "POP",
    legendOptions: {
      title: "Population"
    }
  });

  const addClass = function (min, max, clr, sz, lbl, renderer) {
    renderer.addClassBreakInfo({
      minValue: min,
      maxValue: max,
      symbol: new PointSymbol3D({
        symbolLayers: [
          new IconSymbol3DLayer({
            material: { color: clr },
            resource: { primitive: "circle" },
            size: sz,
            outline: {
              color: "white",
              size: 1
            }
          })
        ]
      }),
      label: lbl
    });
  };

  addClass(10, 50000, "#eff3ff", 3, "Less than 50k", cityRenderer);
  addClass(50000, 100000, "#c6dbef", 5, "50k - 100k", cityRenderer);
  addClass(100000, 250000, "#9ecae1", 7, "100k - 250k", cityRenderer);
  addClass(250000, 500000, "#6baed6", 9, "250k - 500k", cityRenderer);
  addClass(500000, 1000000, "#4292c6", 11, "500k - 1 million", cityRenderer);
  addClass(1000000, 5000000, "#2171b5", 13, "1 - 5 million", cityRenderer);
  addClass(5000000, 150000000,"#084594", 15, "5 million and greater",cityRenderer);

  const template = {
    title: "World Cities: {CITY_NAME}",
    content: "Population: {POP}",
    fieldInfos: [{
        fieldName: "CITY_NAME"},
        {fieldName: "POP",
        format: {
          digitSeparator: true,
          places: 0}
        }]
  };

  const cityLyr = new FeatureLayer({
    url:  "https://sampleserver6.arcgisonline.com/arcgis/rest/services/SampleWorldCities/MapServer/0",
    popupTemplate: template,
    renderer: cityRenderer
  });

  map.add(cityLyr);

  const legend = new Legend({
    view: view,
    layerInfos: [
      {
        layer: cityLyr,
        title: "World Cities by Population"
      }
    ]
  });

  view.ui.add(legend, "bottom-left");
});