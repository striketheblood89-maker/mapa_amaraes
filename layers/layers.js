var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_pendiente_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'pendiente<br />\
    <img src="styles/legend/pendiente_1_0.png" /> <= 10.0000<br />\
    <img src="styles/legend/pendiente_1_1.png" /> 10.0000 - 25.0000<br />\
    <img src="styles/legend/pendiente_1_2.png" /> 25.0000 - 35.0000<br />\
    <img src="styles/legend/pendiente_1_3.png" /> 35.0000 - 45.0000<br />\
    <img src="styles/legend/pendiente_1_4.png" /> 45.0000 - 55.0000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/pendiente_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8191204.852615, -1671149.814293, -8123672.939674, -1551094.843373]
        })
    });
var lyr_aspecto_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'aspecto<br />\
    <img src="styles/legend/aspecto_2_0.png" /> norte<br />\
    <img src="styles/legend/aspecto_2_1.png" /> este<br />\
    <img src="styles/legend/aspecto_2_2.png" /> oeste<br />\
    <img src="styles/legend/aspecto_2_3.png" /> sur<br />\
    <img src="styles/legend/aspecto_2_4.png" /> norte<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/aspecto_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8191204.852615, -1671149.814293, -8123672.939674, -1551094.843373]
        })
    });
var lyr_georaster_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'georaster<br />\
    <img src="styles/legend/georaster_3_0.png" /> <= 2687<br />\
    <img src="styles/legend/georaster_3_1.png" /> 2687 - 3291<br />\
    <img src="styles/legend/georaster_3_2.png" /> 3291 - 3896<br />\
    <img src="styles/legend/georaster_3_3.png" /> 3896 - 4500<br />\
    <img src="styles/legend/georaster_3_4.png" /> > 4500<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/georaster_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8191204.852615, -1671149.814293, -8123672.939674, -1551094.843373]
        })
    });
var lyr_sombras_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'sombras<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/sombras_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8191204.852615, -1671149.814293, -8123672.939674, -1551094.843373]
        })
    });
var format_Aymaraes_distrito_5 = new ol.format.GeoJSON();
var features_Aymaraes_distrito_5 = format_Aymaraes_distrito_5.readFeatures(json_Aymaraes_distrito_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aymaraes_distrito_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aymaraes_distrito_5.addFeatures(features_Aymaraes_distrito_5);
var lyr_Aymaraes_distrito_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aymaraes_distrito_5, 
                style: style_Aymaraes_distrito_5,
                popuplayertitle: 'Aymaraes_distrito',
                interactive: true,
    title: 'Aymaraes_distrito<br />\
    <img src="styles/legend/Aymaraes_distrito_5_0.png" /> CAPAYA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_1.png" /> CARAYBAMBA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_2.png" /> CHALHUANCA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_3.png" /> CHAPIMARCA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_4.png" /> COLCABAMBA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_5.png" /> COTARUSE<br />\
    <img src="styles/legend/Aymaraes_distrito_5_6.png" /> HUAYLLO<br />\
    <img src="styles/legend/Aymaraes_distrito_5_7.png" /> JUSTO APU SAHUARAURA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_8.png" /> LUCRE<br />\
    <img src="styles/legend/Aymaraes_distrito_5_9.png" /> POCOHUANCA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_10.png" /> SAN JUAN DE CHACÑA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_11.png" /> SAÑAYCA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_12.png" /> SORAYA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_13.png" /> TAPAIRIHUA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_14.png" /> TINTAY<br />\
    <img src="styles/legend/Aymaraes_distrito_5_15.png" /> TORAYA<br />\
    <img src="styles/legend/Aymaraes_distrito_5_16.png" /> YANACA<br />' });
var format_iiee_aymaraes_6 = new ol.format.GeoJSON();
var features_iiee_aymaraes_6 = format_iiee_aymaraes_6.readFeatures(json_iiee_aymaraes_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_iiee_aymaraes_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_iiee_aymaraes_6.addFeatures(features_iiee_aymaraes_6);
var lyr_iiee_aymaraes_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_iiee_aymaraes_6, 
                style: style_iiee_aymaraes_6,
                popuplayertitle: 'iiee_aymaraes',
                interactive: true,
    title: 'iiee_aymaraes<br />\
    <img src="styles/legend/iiee_aymaraes_6_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/iiee_aymaraes_6_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/iiee_aymaraes_6_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/iiee_aymaraes_6_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/iiee_aymaraes_6_4.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/iiee_aymaraes_6_5.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/iiee_aymaraes_6_6.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/iiee_aymaraes_6_7.png" /> Primaria<br />\
    <img src="styles/legend/iiee_aymaraes_6_8.png" /> Secundaria<br />\
    <img src="styles/legend/iiee_aymaraes_6_9.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/iiee_aymaraes_6_10.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/iiee_aymaraes_6_11.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/iiee_aymaraes_6_12.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_pendiente_1.setVisible(true);lyr_aspecto_2.setVisible(true);lyr_georaster_3.setVisible(true);lyr_sombras_4.setVisible(true);lyr_Aymaraes_distrito_5.setVisible(true);lyr_iiee_aymaraes_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_pendiente_1,lyr_aspecto_2,lyr_georaster_3,lyr_sombras_4,lyr_Aymaraes_distrito_5,lyr_iiee_aymaraes_6];
lyr_Aymaraes_distrito_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'NOMBDIST', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'hip_video': 'hip_video', 'hiper_text': 'hiper_text', 'hiper_imagen': 'hiper_imagen', });
lyr_iiee_aymaraes_6.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Aymaraes_distrito_5.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'IDDIST': 'Hidden', 'IDDPTO': 'Hidden', 'IDPROV': 'Hidden', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'Hidden', 'DCTO': 'Hidden', 'LEY': 'Hidden', 'FECHA': 'Hidden', 'NOM_CAP': 'Hidden', 'SHAPE_LENG': 'Hidden', 'SHAPE_AREA': 'Hidden', 'SHAPE_LE_1': 'Hidden', 'SHAPE_AR_1': 'Hidden', 'AREA_MINAM': 'Hidden', 'hip_video': 'TextEdit', 'hiper_text': 'TextEdit', 'hiper_imagen': 'TextEdit', });
lyr_iiee_aymaraes_6.set('fieldImages', {'fid': 'Hidden', 'Código Modular': 'Hidden', 'Anexo': 'Hidden', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'Hidden', 'Departamento': 'Hidden', 'Provincia': 'Hidden', 'Distrito': 'Hidden', 'Código DRE/UGEL': 'Hidden', 'DRE / UGEL': 'Hidden', 'Centro Poblado': 'Hidden', 'Código Centro Poblado': 'Hidden', 'Código Local': 'Hidden', 'Dirección': 'Hidden', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'Hidden', 'Altitud': 'Hidden', 'Fuente de coordenadas': 'Hidden', });
lyr_Aymaraes_distrito_5.set('fieldLabels', {'NOMBDIST': 'inline label - always visible', 'NOMBPROV': 'inline label - always visible', 'hip_video': 'no label', 'hiper_text': 'inline label - always visible', 'hiper_imagen': 'inline label - always visible', });
lyr_iiee_aymaraes_6.set('fieldLabels', {'Nombre de SS.EE.': 'inline label - always visible', 'Nivel / Modalidad': 'inline label - always visible', });
lyr_iiee_aymaraes_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});