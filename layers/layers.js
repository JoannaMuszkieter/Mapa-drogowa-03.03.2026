var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Aktywneprojektywektor_1 = new ol.format.GeoJSON();
var features_Aktywneprojektywektor_1 = format_Aktywneprojektywektor_1.readFeatures(json_Aktywneprojektywektor_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aktywneprojektywektor_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aktywneprojektywektor_1.addFeatures(features_Aktywneprojektywektor_1);
var lyr_Aktywneprojektywektor_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aktywneprojektywektor_1, 
                style: style_Aktywneprojektywektor_1,
                popuplayertitle: 'Aktywne projekty wektor',
                interactive: true,
                title: '<img src="styles/legend/Aktywneprojektywektor_1.png" /> Aktywne projekty wektor'
            });
var format_Mapadrogowapriorytet2_2 = new ol.format.GeoJSON();
var features_Mapadrogowapriorytet2_2 = format_Mapadrogowapriorytet2_2.readFeatures(json_Mapadrogowapriorytet2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapadrogowapriorytet2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapadrogowapriorytet2_2.addFeatures(features_Mapadrogowapriorytet2_2);
var lyr_Mapadrogowapriorytet2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapadrogowapriorytet2_2, 
                style: style_Mapadrogowapriorytet2_2,
                popuplayertitle: 'Mapa drogowa priorytet 2',
                interactive: true,
                title: '<img src="styles/legend/Mapadrogowapriorytet2_2.png" /> Mapa drogowa priorytet 2'
            });
var format_Mapadrogowapriorytet1_3 = new ol.format.GeoJSON();
var features_Mapadrogowapriorytet1_3 = format_Mapadrogowapriorytet1_3.readFeatures(json_Mapadrogowapriorytet1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapadrogowapriorytet1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapadrogowapriorytet1_3.addFeatures(features_Mapadrogowapriorytet1_3);
var lyr_Mapadrogowapriorytet1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapadrogowapriorytet1_3, 
                style: style_Mapadrogowapriorytet1_3,
                popuplayertitle: 'Mapa drogowa priorytet 1',
                interactive: true,
                title: '<img src="styles/legend/Mapadrogowapriorytet1_3.png" /> Mapa drogowa priorytet 1'
            });
var format_sklepyBM_4 = new ol.format.GeoJSON();
var features_sklepyBM_4 = format_sklepyBM_4.readFeatures(json_sklepyBM_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sklepyBM_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sklepyBM_4.addFeatures(features_sklepyBM_4);
var lyr_sklepyBM_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sklepyBM_4, 
                style: style_sklepyBM_4,
                popuplayertitle: 'sklepy BM',
                interactive: true,
                title: '<img src="styles/legend/sklepyBM_4.png" /> sklepy BM'
            });
var group_MapyPodkadowe = new ol.layer.Group({
                                layers: [lyr_OpenStreetMap_0,lyr_Aktywneprojektywektor_1,lyr_Mapadrogowapriorytet2_2,lyr_Mapadrogowapriorytet1_3,lyr_sklepyBM_4,],
                                fold: 'open',
                                title: 'Mapy Podkładowe'});

lyr_OpenStreetMap_0.setVisible(true);lyr_Aktywneprojektywektor_1.setVisible(true);lyr_Mapadrogowapriorytet2_2.setVisible(true);lyr_Mapadrogowapriorytet1_3.setVisible(true);lyr_sklepyBM_4.setVisible(true);
var layersList = [group_MapyPodkadowe];
lyr_Aktywneprojektywektor_1.set('fieldAliases', {'lokalizacj': 'lokalizacj', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Mapadrogowapriorytet2_2.set('fieldAliases', {'fid': 'fid', 'lokalizacja': 'lokalizacja', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Mapadrogowapriorytet1_3.set('fieldAliases', {'fid': 'fid', 'lokalizacja': 'lokalizacja', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_sklepyBM_4.set('fieldAliases', {'fid': 'fid', 'adr_city': 'adr_city', 'com_name': 'com_name', 'adr_street': 'adr_street', 'adr_postcode': 'adr_postcode', 'com_adh': 'com_adh', 'com_warehouse': 'com_warehouse', 'sale_area': 'sale_area', 'idPRNG': 'idPRNG', 'n_id_ter': 'n_id_ter', 'adm_gmi': 'adm_gmi', 'adm_woj': 'adm_woj', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Aktywneprojektywektor_1.set('fieldImages', {'lokalizacj': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_na': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Mapadrogowapriorytet2_2.set('fieldImages', {'fid': 'TextEdit', 'lokalizacja': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Mapadrogowapriorytet1_3.set('fieldImages', {'fid': 'TextEdit', 'lokalizacja': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_sklepyBM_4.set('fieldImages', {'fid': 'TextEdit', 'adr_city': 'TextEdit', 'com_name': 'TextEdit', 'adr_street': 'TextEdit', 'adr_postcode': 'TextEdit', 'com_adh': 'TextEdit', 'com_warehouse': 'TextEdit', 'sale_area': 'TextEdit', 'idPRNG': 'TextEdit', 'n_id_ter': 'TextEdit', 'adm_gmi': 'TextEdit', 'adm_woj': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Aktywneprojektywektor_1.set('fieldLabels', {'lokalizacj': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_na': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'hidden field', });
lyr_Mapadrogowapriorytet2_2.set('fieldLabels', {'fid': 'hidden field', 'lokalizacja': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Mapadrogowapriorytet1_3.set('fieldLabels', {'fid': 'hidden field', 'lokalizacja': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_sklepyBM_4.set('fieldLabels', {'fid': 'hidden field', 'adr_city': 'no label', 'com_name': 'no label', 'adr_street': 'no label', 'adr_postcode': 'no label', 'com_adh': 'no label', 'com_warehouse': 'no label', 'sale_area': 'inline label - visible with data', 'idPRNG': 'hidden field', 'n_id_ter': 'hidden field', 'adm_gmi': 'hidden field', 'adm_woj': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'hidden field', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'hidden field', });
lyr_sklepyBM_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});