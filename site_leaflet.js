// JavaScript Document
var map = L.map('map').setView([0, 0], 1);
var tiles = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(map);

function choosecolor(feature, latlng) {

    var rsrp = Number(feature.properties.RSRP);
    var color;
    if (feature.properties.RSRP == null ||
        feature.properties.RSRP === "" ||
        !Number.isFinite(rsrp)) {

        color = "#808080";

    } else if (rsrp >= -80) {

        color = "#16A34A";

    } else if (rsrp >= -90) {

        color = "#84CC16";

    } else if (rsrp >= -100) {

        color = "#EAB308";

    } else if (rsrp >= -110) {

        color = "#F97316";

    } else {

        color = "#DC2626";

    }

    return L.circleMarker(latlng, {
        radius: 4,
        fillColor: color,
        color: "#333333",
        weight: 0.5,
        opacity: 1,
        fillOpacity: 0.8
    });
}

function info(feature, layer) {

    layer.bindPopup(
        "RSRP: " + feature.properties.RSRP + " dBm"
    );

}


fetch("data2.geojson").then(response =>response.json()).then(data => {

	var excellent = L.geoJSON(data, {
        filter: feature => Number(feature.properties.RSRP) >= -80,
        pointToLayer: choosecolor,
        onEachFeature: info
    });

    var good = L.geoJSON(data, {
        filter: feature => Number(feature.properties.RSRP) < -80 &&
                           Number(feature.properties.RSRP) >= -90,
        pointToLayer: choosecolor,
        onEachFeature: info
    });

    var fair = L.geoJSON(data, {
        filter: feature => Number(feature.properties.RSRP) < -90 &&
                           Number(feature.properties.RSRP) >= -100,
        pointToLayer: choosecolor,
        onEachFeature: info
    });

    var poor = L.geoJSON(data, {
        filter: feature => Number(feature.properties.RSRP) < -100 &&
                           Number(feature.properties.RSRP) >= -110,
        pointToLayer: choosecolor,
        onEachFeature: info
    });

    var veryPoor = L.geoJSON(data, {
        filter: feature => Number(feature.properties.RSRP) < -110,
        pointToLayer: choosecolor,
        onEachFeature: info
    });

    L.control.layers(
        {
            "OpenStreetMap": tiles
        },
        {
            "Excellent": excellent,
            "Good": good,
            "Fair": fair,
            "Poor": poor,
            "Very Poor": veryPoor
        }
    ).addTo(map);
    excellent.addTo(map);
    good.addTo(map);
    fair.addTo(map);
    poor.addTo(map);
    veryPoor.addTo(map);

});


var legend = L.control({
    position: 'bottomright'
});

legend.onAdd = function(map) {

    var div = L.DomUtil.create('div', 'info legend');

    var colors = [
        '#16A34A',
        '#84CC16',
        '#EAB308',
        '#F97316',
        '#DC2626'
    ];

    var labels = [
        'Excellent',
        'Good',
        'Fair',
        'Poor',
        'Very Poor'
    ];

    div.innerHTML = '<b>Signal Strength (RSRP)</b><br>';

    for (var i = 0; i < colors.length; i++) {

        div.innerHTML +=
            '<i style="background:' + colors[i] +
            '; width:12px; height:12px; display:inline-block; margin-right:6px;"></i>' +
            labels[i] + '<br>';

    }

    return div;
};

legend.addTo(map);
