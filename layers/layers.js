var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google (Satellite)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_nigerianewscores_1 = new ol.format.GeoJSON();
var features_nigerianewscores_1 = format_nigerianewscores_1.readFeatures(json_nigerianewscores_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nigerianewscores_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nigerianewscores_1.addFeatures(features_nigerianewscores_1);
var lyr_nigerianewscores_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nigerianewscores_1, 
                style: style_nigerianewscores_1,
                popuplayertitle: 'nigeria-new-scores',
                interactive: true,
    title: 'nigeria-new-scores<br />\
    <img src="styles/legend/nigerianewscores_1_0.png" /> 0 - 1<br />\
    <img src="styles/legend/nigerianewscores_1_1.png" /> 1 - 2<br />\
    <img src="styles/legend/nigerianewscores_1_2.png" /> 2 - 3<br />\
    <img src="styles/legend/nigerianewscores_1_3.png" /> 3 - 4<br />\
    <img src="styles/legend/nigerianewscores_1_4.png" /> 4 - 5<br />' });
var format_ConnectivityStations_2 = new ol.format.GeoJSON();
var features_ConnectivityStations_2 = format_ConnectivityStations_2.readFeatures(json_ConnectivityStations_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ConnectivityStations_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ConnectivityStations_2.addFeatures(features_ConnectivityStations_2);
var lyr_ConnectivityStations_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ConnectivityStations_2, 
                style: style_ConnectivityStations_2,
                popuplayertitle: 'Connectivity Stations',
                interactive: true,
                title: '<img src="styles/legend/ConnectivityStations_2.png" /> Connectivity Stations'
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
var format_Maxcluster_4 = new ol.format.GeoJSON();
var features_Maxcluster_4 = format_Maxcluster_4.readFeatures(json_Maxcluster_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Maxcluster_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Maxcluster_4.addFeatures(features_Maxcluster_4);
var lyr_Maxcluster_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Maxcluster_4, 
                style: style_Maxcluster_4,
                popuplayertitle: 'Max cluster',
                interactive: true,
                title: '<img src="styles/legend/Maxcluster_4.png" /> Max cluster'
            });
var format_Planned_5 = new ol.format.GeoJSON();
var features_Planned_5 = format_Planned_5.readFeatures(json_Planned_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Planned_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Planned_5.addFeatures(features_Planned_5);
var lyr_Planned_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Planned_5, 
                style: style_Planned_5,
                popuplayertitle: 'Planned',
                interactive: true,
    title: 'Planned<br />\
    <img src="styles/legend/Planned_5_0.png" /> 12 Racks<br />\
    <img src="styles/legend/Planned_5_1.png" /> 6 Racks<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_nigerianewscores_1.setVisible(true);lyr_ConnectivityStations_2.setVisible(true);lyr_ActiveSites_3.setVisible(true);lyr_Maxcluster_4.setVisible(true);lyr_Planned_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_nigerianewscores_1,lyr_ConnectivityStations_2,lyr_ActiveSites_3,lyr_Maxcluster_4,lyr_Planned_5];
lyr_nigerianewscores_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'score': 'score', });
lyr_ConnectivityStations_2.set('fieldAliases', {'id': 'id', 'SS Name': 'SS Name', });
lyr_ActiveSites_3.set('fieldAliases', {'SN': 'SN', 'State': 'State', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Operational Status': 'Operational Status', });
lyr_Maxcluster_4.set('fieldAliases', {'Planned Sites': 'Planned Sites', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Planned_5.set('fieldAliases', {'id': 'id', 'SS Size': 'SS Size', 'Lat': 'Lat', 'Long': 'Long', });
lyr_nigerianewscores_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'score': 'TextEdit', });
lyr_ConnectivityStations_2.set('fieldImages', {'id': 'TextEdit', 'SS Name': 'Range', });
lyr_ActiveSites_3.set('fieldImages', {'SN': 'Range', 'State': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Operational Status': 'TextEdit', });
lyr_Maxcluster_4.set('fieldImages', {'Planned Sites': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Planned_5.set('fieldImages', {'id': 'TextEdit', 'SS Size': 'TextEdit', 'Lat': 'TextEdit', 'Long': 'TextEdit', });
lyr_nigerianewscores_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'score': 'inline label - always visible', });
lyr_ConnectivityStations_2.set('fieldLabels', {'id': 'no label', 'SS Name': 'no label', });
lyr_ActiveSites_3.set('fieldLabels', {'SN': 'no label', 'State': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Operational Status': 'no label', });
lyr_Maxcluster_4.set('fieldLabels', {'Planned Sites': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_Planned_5.set('fieldLabels', {'id': 'no label', 'SS Size': 'inline label - always visible', 'Lat': 'no label', 'Long': 'no label', });
lyr_Planned_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});