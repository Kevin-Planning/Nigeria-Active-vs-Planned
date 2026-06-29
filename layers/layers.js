var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google (Satellite)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_ConnectivityStations_1 = new ol.format.GeoJSON();
var features_ConnectivityStations_1 = format_ConnectivityStations_1.readFeatures(json_ConnectivityStations_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ConnectivityStations_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ConnectivityStations_1.addFeatures(features_ConnectivityStations_1);
var lyr_ConnectivityStations_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ConnectivityStations_1, 
                style: style_ConnectivityStations_1,
                popuplayertitle: 'Connectivity Stations',
                interactive: true,
                title: '<img src="styles/legend/ConnectivityStations_1.png" /> Connectivity Stations'
            });
var format_Maxcluster_2 = new ol.format.GeoJSON();
var features_Maxcluster_2 = format_Maxcluster_2.readFeatures(json_Maxcluster_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Maxcluster_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Maxcluster_2.addFeatures(features_Maxcluster_2);
var lyr_Maxcluster_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Maxcluster_2, 
                style: style_Maxcluster_2,
                popuplayertitle: 'Max cluster',
                interactive: true,
                title: '<img src="styles/legend/Maxcluster_2.png" /> Max cluster'
            });
var format_ActiveSites_3 = new ol.format.GeoJSON();
var features_ActiveSites_3 = format_ActiveSites_3.readFeatures(json_ActiveSites_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ActiveSites_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ActiveSites_3.addFeatures(features_ActiveSites_3);
var lyr_ActiveSites_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ActiveSites_3, 
                style: style_ActiveSites_3,
                popuplayertitle: 'Active Sites',
                interactive: true,
                title: '<img src="styles/legend/ActiveSites_3.png" /> Active Sites'
            });
var format_Planned_4 = new ol.format.GeoJSON();
var features_Planned_4 = format_Planned_4.readFeatures(json_Planned_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Planned_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Planned_4.addFeatures(features_Planned_4);
var lyr_Planned_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Planned_4, 
                style: style_Planned_4,
                popuplayertitle: 'Planned',
                interactive: true,
    title: 'Planned<br />\
    <img src="styles/legend/Planned_4_0.png" /> 12 Racks<br />\
    <img src="styles/legend/Planned_4_1.png" /> 6 Racks<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_ConnectivityStations_1.setVisible(true);lyr_Maxcluster_2.setVisible(true);lyr_ActiveSites_3.setVisible(true);lyr_Planned_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_ConnectivityStations_1,lyr_Maxcluster_2,lyr_ActiveSites_3,lyr_Planned_4];
lyr_ConnectivityStations_1.set('fieldAliases', {'id': 'id', 'SS Name': 'SS Name', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Maxcluster_2.set('fieldAliases', {'Planned Sites': 'Planned Sites', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_ActiveSites_3.set('fieldAliases', {'SN': 'SN', 'State': 'State', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Operational Status': 'Operational Status', });
lyr_Planned_4.set('fieldAliases', {'id': 'id', 'SS Size': 'SS Size', 'Lat': 'Lat', 'Long': 'Long', });
lyr_ConnectivityStations_1.set('fieldImages', {'id': 'TextEdit', 'SS Name': 'Range', 'Latitude': '', 'Longitude': '', });
lyr_Maxcluster_2.set('fieldImages', {'Planned Sites': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_ActiveSites_3.set('fieldImages', {'SN': 'Range', 'State': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Operational Status': 'TextEdit', });
lyr_Planned_4.set('fieldImages', {'id': 'TextEdit', 'SS Size': 'TextEdit', 'Lat': 'TextEdit', 'Long': 'TextEdit', });
lyr_ConnectivityStations_1.set('fieldLabels', {'id': 'no label', 'SS Name': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_Maxcluster_2.set('fieldLabels', {'Planned Sites': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_ActiveSites_3.set('fieldLabels', {'SN': 'no label', 'State': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Operational Status': 'no label', });
lyr_Planned_4.set('fieldLabels', {'id': 'no label', 'SS Size': 'inline label - always visible', 'Lat': 'no label', 'Long': 'no label', });
lyr_Planned_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});