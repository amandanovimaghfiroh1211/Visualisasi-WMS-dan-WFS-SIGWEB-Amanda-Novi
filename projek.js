// ===============================
// MEMBUAT MAP
// ===============================
const map = L.map('map').setView([37, -96], 4);

// ===============================
// BASEMAP OPENSTREETMAP
// ===============================
L.tileLayer(
  'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  {
    attribution: '&copy; OpenStreetMap'
  }
).addTo(map);

// ===============================
// SCALE BAR
// ===============================
L.control.scale().addTo(map);

// ===============================
// WMS STATES USA
// ===============================
const wmsLayer = L.tileLayer.wms(
  'https://ahocevar.com/geoserver/wms',
  {
    layers: 'topp:states',
    format: 'image/png',
    transparent: true,
    opacity: 0.4
  }
).addTo(map);

// ===============================
// VARIABLE WFS
// ===============================
let statesLayer;

// ===============================
// URL WFS
// ===============================
const wfsUrl =
  'https://ahocevar.com/geoserver/wfs?' +
  'service=WFS&' +
  'version=1.0.0&' +
  'request=GetFeature&' +
  'typeName=topp:states&' +
  'outputFormat=application/json';

// ===============================
// FETCH WFS
// ===============================
fetch(wfsUrl)

  .then(response => response.json())

  .then(data => {

    // ===============================
    // WFS GEOJSON
    // ===============================
    statesLayer = L.geoJSON(data, {

      // STYLE
      style: {

        color: '#00ff88',

        weight: 2,

        fillColor: '#00ff88',

        fillOpacity: 0.1

      },

      // INTERAKSI
      onEachFeature: function(feature, layer){

        // POPUP
        layer.bindPopup(
          '<b>State:</b> ' +
          feature.properties.STATE_NAME +
          '<br><b>Sub Region:</b> ' +
          feature.properties.SUB_REGION
        );

        // HOVER
        layer.on('mouseover', function(){

          this.setStyle({

            fillOpacity: 0.4

          });

        });

        // OUT
        layer.on('mouseout', function(){

          this.setStyle({

            fillOpacity: 0.1

          });

        });

        // CLICK
        layer.on('click', function(){

          map.fitBounds(layer.getBounds());

        });

      }

    }).addTo(map);

  })

  .catch(error => {

    console.log(error);

  });

// ===============================
// TOGGLE WMS
// ===============================
document
  .getElementById('toggleWMS')

  .addEventListener('change', function(){

    if(this.checked){

      map.addLayer(wmsLayer);

    }else{

      map.removeLayer(wmsLayer);

    }

  });

// ===============================
// TOGGLE WFS
// ===============================
document
  .getElementById('toggleWFS')

  .addEventListener('change', function(){

    if(!statesLayer) return;

    if(this.checked){

      map.addLayer(statesLayer);

    }else{

      map.removeLayer(statesLayer);

    }

  });