"use strict";
/* Datos de los capítulos (rankings, barras, series anuales). */

/* ============ datos ============ */
const D = {
  m2: [[2014,101579],[2015,112072],[2016,63478],[2017,66752],[2018,57360],[2019,61308],[2020,54951],[2021,60516],[2022,38211],[2023,20532],[2024,95646],[2025,126340],[2026,152009]],
  hipProv: [["CABA",46.3],["Chubut",19.4],["Neuquén",16.5],["Tierra del Fuego",15.7],["Mendoza",13],["Córdoba",11.5],["Río Negro",11.4],["Santa Fe",11.1],["Buenos Aires",10.4],["Santa Cruz",9.1],["La Pampa",8.2],["Entre Ríos",6.3],["San Juan",6.1],["San Luis",5.4],["Tucumán",4.8],["Salta",4.5],["Corrientes",3.1],["La Rioja",2.1],["Jujuy",2.1],["Catamarca",2],["Chaco",1.8],["Misiones",1.3],["Santiago del Estero",0.9],["Formosa",0.8]],
  /* compraventas acumuladas de enero a octubre (Colegio de Escribanos, informe de octubre de 2026) */
  escr: [[2010,49211],[2011,51581],[2012,38686],[2013,28211],[2014,27094],[2015,29537],[2016,33755],[2017,48967],[2018,47547],[2019,27754],[2020,13187],[2021,22606],[2022,26131],[2023,31911],[2024,41348],[2025,56564],[2026,54971]],
  pob: [["CABA",-55],["Gran Tucumán",-46],["Santiago del Estero",-44],["Río Cuarto",-44],["Gran Córdoba",-40],["Formosa",-39],["Mar del Plata",-39],["Gran Rosario",-38],["Río Gallegos",-38],["Gran Santa Fe",-37],["Bahía Blanca",-35],["Gran Mendoza",-31],["Gran La Plata",-27],["Rawson – Trelew",-27],["Partidos del GBA",-27],["Neuquén – Plottier",-26],["Ushuaia – Río Grande",-12]],
  ind: [["Río Cuarto",-70],["Santiago del Estero",-69],["Formosa",-69],["Gran Tucumán",-68],["Neuquén – Plottier",-64],["Gran Rosario",-63],["Gran Mendoza",-60],["Mar del Plata",-56],["Gran Córdoba",-51],["Rawson – Trelew",-50],["Partidos del GBA",-43],["Gran La Plata",-42],["CABA",-41],["Gran Santa Fe",-38],["Río Gallegos",0],["Ushuaia – Río Grande",5],["Bahía Blanca",25]],
  delitos: [["Robos",-19,-21],["Hurtos",-15,-19],["Homicidios dolosos",-18,-14],["Muertes en siniestros viales",-10,-12]],
  robos: [["Tucumán",-39.8],["Santa Fe",-35.5],["Córdoba",-28.1],["Entre Ríos",-25.2],["Salta",-23.9],["CABA",-20.9],["Total nacional",-19.4],["Mendoza",-14.3],["Misiones",-4.0]],
  /* patentamientos (inscripciones iniciales DNRPA), enero a noviembre de 2026 contra el mismo período de 2023, en % */
  autos: [["Mendoza",47.6],["Río Negro",47.1],["Chubut",44.9],["Jujuy",44.3],["Neuquén",39.9],["Santa Fe",32.2],["Santiago del Estero",27.0],["Córdoba",26.3],["San Juan",24.8],["CABA",20.3],["Entre Ríos",20.0],["Buenos Aires",18.1],["Tucumán",16.5],["Catamarca",16.1],["La Pampa",14.7],["La Rioja",14.4],["Chaco",13.8],["San Luis",11.5],["Corrientes",10.1],["Tierra del Fuego",6.2],["Formosa",4.5],["Salta",-15.2],["Santa Cruz",-15.3],["Misiones",-17.7]],
  motos: [["Tucumán",167.3],["Jujuy",160.5],["San Juan",138.1],["Santiago del Estero",134.2],["Corrientes",129.5],["Chaco",114.4],["Catamarca",106.9],["Entre Ríos",103.5],["Neuquén",102.1],["La Pampa",98.7],["Río Negro",97.6],["Salta",92.0],["Misiones",90.8],["Mendoza",83.9],["Santa Fe",75.8],["Buenos Aires",72.7],["Córdoba",70.3],["Formosa",66.7],["San Luis",55.2],["La Rioja",48.1],["Chubut",33.9],["Santa Cruz",21.2],["CABA",8.8],["Tierra del Fuego",-41.7]],
  act: [["Nación (EMAE)","ctx2",[100,94.9,100.7,103.1],"Nación"],["Provincia de Bs. As.","2",[100,94.2,98.2,101.2],"PBA"],["Ciudad","hi",[100,94.2,98.4,99.2],"Ciudad"]],
  /* PGB por sector, II trimestre de 2026: variación interanual (IDECBA, informe 2061, cuadro C.3); peso a precios corrientes, cálculo propio sobre el cuadro C.4 */
  pbg: [["Financiero (15%)",7.7],["Primario (1%)",2.4],["Servicios sociales y de salud (4%)",1.0],["Transporte y comunicaciones (8%)",0.9],["Hoteles y restaurantes (7%)",0.8],["Enseñanza (4%)",0.6],["Construcción (3%)",0.3],["Administración pública (7%)",-0.6],["Inmobiliarios y empresariales (19%)",-0.7],["Industria (8%)",-1.8],["Servicio doméstico (1%)",-2.1],["Comercio (18%)",-2.2],["Servicios comunitarios y personales (3%)",-3.3],["Electricidad, gas y agua (1%)",-3.5]],
  /* IPCBA por aperturas: variación real (índice de la apertura ÷ nivel general), octubre de 2026 contra noviembre de 2023, en % */
  food: [["Frutas",-34.4],["Pan y cereales",-12.8],["Azúcar y postres",-12.1],["Leche, lácteos y huevos",-6.2],["Bebidas sin alcohol",-4.2],["Aceites y grasas",-3.1],["Otros alimentos",-1.9],["Carnes",-0.6],["Verduras y legumbres",4.3],["Expensas",30.0]],
  calle: [["2017-11",636,966],["2018-05",662,1091],["2018-11",858,1260],["2019-05",870,1146],["2019-11",833,901],["2021-05",1605,968],["2022-05",1600,1011],["2023-05",2268,1243],["2023-11",2108,1178],["2024-05",2235,1325],["2024-11",2813,1236],["2025-05",2948,1574],["2025-11",3546,1613]],
  cities: [["CABA",4274],["Seúl",3400],["Barcelona",2500],["San Pablo",2300],["Madrid",2300],["Ciudad de México",2000]],
  /* Entender la Ciudad · series de producción, empleo e ingresos publicadas por IDECBA */
  pgb: [[2004,91224],[2005,100824],[2006,112414],[2007,121983],[2008,127107],[2009,127005],[2010,136078],[2011,144205],[2012,146478],[2013,148654],[2014,146338],[2015,149805],[2016,146422],[2017,150659],[2018,149767],[2019,145961],[2020,130515],[2021,143880],[2022,152674],[2023,155183],[2024,146559],[2025,153023]],
  sect: [["Intermediación financiera (13,5%)",12.2],["Agro, pesca y minería (1,9%)",6.2],["Servicios sociales y de salud (7,2%)",2.8],["Enseñanza (2,8%)",1.5],["Inmobiliarios y empresariales (20,1%)",-1.4],["Transporte y comunicaciones (9,0%)",-1.8],["Servicios comunitarios y personales (4,0%)",-1.8],["Administración pública (5,5%)",-2.0],["Electricidad, gas y agua (0,7%)",-2.9],["Comercio (15,0%)",-4.5],["Servicio doméstico (0,8%)",-4.8],["Hoteles y restaurantes (3,3%)",-6.0],["Industria manufacturera (12,5%)",-7.7],["Construcción (3,7%)",-13.4]],
  desoc: [["II trim. 2023",6.8],["II trim. 2025",7.7],["II trim. 2026",7.2]],
  desocZona: [["Norte",5.6,"zn"],["Centro",7.0,"zc"],["Ciudad",7.2,"ctx2"],["Sur",9.1,"zs"]],
  itfReal: [["Sur",2.0,"zs"],["Ciudad",-4.2,"ctx2"],["Centro",-5.1,"zc"],["Norte",-6.0,"zn"]]
};


