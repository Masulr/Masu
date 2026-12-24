"use client";

import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";
import { useMemo, useState } from "react";

const groups = [
  { title:"Real estate & property", icon:"01", description:"Homes, land, commercial premises, warehouses and industrial property.", subs:["Apartments & flats","Houses, villas & townhouses","Luxury & holiday homes","Rooms & shared accommodation","Residential land & plots","Commercial buildings","Offices & business centres","Shops & retail premises","Shopping centres","Hotels, resorts & guest houses","Restaurants & hospitality premises","Warehouses & distribution centres","Factories & industrial buildings","Industrial parks & logistics sites","Agricultural land & farms","Forests & woodland (where lawful)","Development land & projects","Parking spaces & garages","Property for sale","Property for rent & lease","Residential property rentals","Commercial property leases","Industrial property rentals","Factory & production facility leases","Office space rentals","Retail premises leases","Warehouse & storage rentals"] },
  { title:"Vehicles, transport & aviation", icon:"02", description:"Road vehicles, marine and aviation, logistics and transport assets.", subs:["New cars","Used cars","Classic & collector cars","Electric & hybrid vehicles","Luxury & performance cars","Motorcycles & scooters","Trucks & lorries","Vans & commercial vehicles","Buses & coaches","Trailers & semi-trailers","Caravans & motorhomes","Construction vehicles","Agricultural vehicles","Emergency & specialist vehicles","Vehicle parts & accessories","Tyres & wheels","Vehicle servicing equipment","Vehicle rental & leasing","Vehicle fleets","Personalised registration plates (where transferable by law)","Rare, historic & collectible number plates","Vehicle storage & parking","Car and van hire fleets","Truck & commercial vehicle leasing","Yachts & motorboats","Sailing boats","Fishing vessels","Commercial ships","Cargo vessels","Passenger vessels","Jet skis & personal watercraft","Marine engines","Navigation equipment","Marine parts & accessories","Shipyard equipment","Port & harbour equipment","Shipping containers","Maritime businesses & services","Vessel charter & rental","Vessel charter & leasing","Private aircraft","Commercial aircraft","Helicopters","Gliders & sport aircraft","Aircraft engines & components","Avionics & navigation systems","Aircraft maintenance equipment","Airport ground-support equipment","Hangars & aviation facilities","Aircraft charter & leasing","Aviation businesses & services","Aircraft leasing & charter","Warehouses","Distribution centres","Freight companies","Trucking fleets","Delivery vehicles","Rail freight equipment","Material handling systems","Pallets & containers","Cold-chain logistics","Loading dock equipment","Logistics software & services","Storage & fulfilment services"] },
  { title:"Industry, machinery & construction", icon:"03", description:"Factories, equipment, construction, materials, energy and industrial resources.", subs:["Factories for sale","Factories for lease","Complete manufacturing enterprises","Food & beverage factories","Textile & clothing factories","Automotive & component plants","Steel mills & metal production","Metal fabrication facilities","Chemical plants (licensed activities only)","Pharmaceutical production (licensed activities only)","Plastics & polymer factories","Packaging plants","Electronics & semiconductor facilities","Furniture & woodworking factories","Building materials factories","Cement & concrete plants","Paper, pulp & printing plants","Glass & ceramics factories","Recycling & waste-processing plants","Energy generation facilities","Water treatment facilities","Industrial workshops","Production halls & industrial buildings","Industrial land & development sites","Turnkey production facilities","Packaging factories for sale","Packaging production lines","Carton & cardboard packaging","Corrugated board products","Flexible packaging materials","Plastic packaging (lawful products)","Glass bottles & containers","Metal cans & containers","Industrial pallets & crates","Food-grade packaging supplies","Labels & barcode materials","Commercial printing presses","Digital printing equipment","Large-format printing systems","Label printing machines","Filling, sealing & wrapping machines","Packaging design services","Print shops & commercial printers","Packaging materials wholesale","Packaging machinery rental","CNC machines & machining centres","Lathes, mills & presses","Welding & metalworking equipment","Robots & automation systems","Complete production lines","Food-processing machinery","Textile & sewing machinery","Packaging & filling machinery","Printing machinery","Woodworking machinery","Plastic processing machinery","Industrial pumps & compressors","Generators & power systems","Motors, drives & transformers","Pumps, valves & industrial piping","Mining & quarry equipment","Construction machinery","Cranes, lifts & hoists","Forklifts & warehouse equipment","Agricultural machinery","Workshop tools","Laboratory & testing equipment","Medical equipment (subject to licensing)","Spare parts & components","Equipment rental & leasing","Construction machinery hire","Industrial equipment leasing","Agricultural machinery hire","Forklift & crane rental","Tools & workshop equipment hire","Construction companies","Building contractors","Cement & concrete","Steel & metal products","Timber & structural wood","Bricks, blocks & stone","Glass & glazing","Roofing & insulation","Electrical supplies","Plumbing & HVAC supplies","Road construction equipment","Earthmoving machinery","Scaffolding & formwork","Quarries & aggregate sites","Infrastructure projects & assets","Construction project materials","Mining businesses for sale","Operating mines & quarries","Mining concessions (where transferable)","Mineral deposits & exploration projects","Metal ores & concentrates","Industrial minerals","Stone, marble & granite quarries","Sand, gravel & aggregate operations","Coal mining assets (where lawful)","Mining land & industrial sites","Drilling rigs & equipment","Crushing & screening plants","Mineral processing equipment","Conveyors & material handling","Underground mining machinery","Open-pit mining machinery","Surveying & geological equipment","Mine safety systems","Mine vehicles & fleets","Mining services & contractors","Metals & ores","Timber & pulp","Textile raw materials","Polymers & plastics feedstock","Industrial chemicals (regulated trade only)","Solar panels & systems","Wind energy equipment","Battery storage systems","Generators & power infrastructure","Water & wastewater systems","Recycling equipment","Environmental technology","Energy project assets","Power plants for sale","Power generation projects","Solar farms & utility-scale solar","Wind farms & wind projects","Hydroelectric facilities","Biomass & biogas plants","Battery energy storage projects","Electrical substations","Transformers & switchgear","Power distribution networks","Grid connection equipment","Backup power systems","Industrial boilers & turbines","Heat and district energy systems","Water utility infrastructure","Wastewater treatment plants","Gas utility infrastructure (licensed)","Energy storage equipment","Energy service companies","Renewable energy project rights","Industrial polymers & resins","Plastic granules & compounds","Rubber materials & products","Industrial adhesives & sealants","Coatings, paints & finishes","Glassmaking materials","Ceramic & refractory materials","Composite materials","Carbon fibre materials","Industrial gases (licensed supply)","Water treatment chemicals (regulated)","Cleaning chemicals for industry","Laboratory chemicals (authorised trade)","Chemical storage systems","Chemical processing equipment","Mixing & dosing systems","Plastic moulding machinery","Extrusion & injection moulding lines","Chemical plants & facilities","Specialty material suppliers","Waste management companies","Recycling plants for sale","Material recovery facilities","Waste sorting equipment","Industrial recycling machinery","Metal scrap processing","Paper & cardboard recycling","Glass recycling facilities","Plastic recycling lines","Textile reuse & recycling","Electronic waste recycling","Battery recycling facilities","Construction waste processing","Organic waste & composting","Biogas from organic waste","Waste collection fleets","Transfer stations & depots","Landfill equipment & facilities (permitted)","Reclaimed & reused materials","Environmental remediation services"] },
  { title:"Electronics & technology", icon:"04", description:"Consumer electronics, computing, communications and technology.", subs:["Mobile phones & smartphones","Tablets & e-readers","Laptops & desktop computers","Monitors & displays","Servers & data-centre equipment","Networking & telecom equipment","Computer components","Storage & backup systems","Cameras & photography","TVs, audio & home entertainment","Gaming consoles & accessories","Smart home devices","Printers & scanners","Office electronics","Electronic components","Renewable energy electronics","Used & refurbished electronics","Software and digital services (where permitted)","Data centres for sale or lease","Colocation facilities","Server racks & cabinets","Enterprise servers","Cloud infrastructure equipment","Fibre optic networks","Telecommunications towers","Mobile network infrastructure","Satellite communications equipment","Radio & broadcast transmitters","Network switches & routers","Enterprise cybersecurity hardware","Telecom power systems","Cooling systems for data centres","Uninterruptible power supplies","Structured cabling & fibre components","Internet service providers","Telecom businesses for acquisition","Network operations facilities","Telecommunications installation services"] },
  { title:"Home, lifestyle & personal goods", icon:"05", description:"Home, fashion, personal care, sport, children, pets, books and creative goods.", subs:["Living room furniture","Bedroom furniture","Kitchen & dining","Bathroom fittings","Home appliances","Lighting & lamps","Interior decoration","Carpets, rugs & textiles","Kitchenware & tableware","Home improvement","Garden furniture","Plants & gardening supplies","Outdoor structures","Pools & spa equipment","Cleaning equipment","Heating & cooling","Doors, windows & fittings","Home storage & organisation","Women's clothing","Men's clothing","Children's clothing","Shoes & boots","Bags & luggage","Watches","Jewellery","Eyewear","Fashion accessories","Sportswear","Workwear & uniforms","Traditional & cultural clothing","Luxury & designer fashion (authentic goods only)","Vintage & second-hand fashion","Textiles & fabrics","Skincare","Haircare","Cosmetics & makeup","Fragrances","Personal care appliances","Salon furniture & equipment","Barber equipment","Spa & wellness equipment","Beauty services","Professional beauty supplies","Gym & fitness equipment","Team sports equipment","Cycling & bicycles","Running & athletics","Camping & hiking","Fishing equipment","Hunting equipment where lawful","Water sports","Winter sports","Golf equipment","Racquet sports","Equestrian equipment","Playground equipment","Outdoor recreation vehicles","Sports facilities & venues","Baby clothing","Strollers & car seats","Nursery furniture","Feeding & care products","Toys & games","Educational toys","School supplies","Books & learning materials","Musical learning equipment","Play equipment","Classroom furniture & supplies","Pets & companion animals (where lawful)","Livestock","Horses & equestrian animals","Poultry & farm birds","Animal feed","Pet food & accessories","Veterinary equipment","Animal housing & farm systems","Animal transport equipment","Grooming & care services","Animal breeding services (licensed where required)","Books & textbooks","Comics & graphic novels","Vinyl & music collections","Musical instruments","Studio & recording equipment","DJ equipment","Film & video equipment","Broadcast equipment","Art supplies","Craft tools & materials","Photography studio equipment","Theatre & stage equipment"] },
  { title:"Agriculture, food & forestry", icon:"06", description:"Farms, agricultural equipment, forestry, food and wholesale supplies.", subs:["Farms & agricultural businesses","Agricultural land","Greenhouses & nurseries","Tractors & harvesters","Irrigation systems","Seeds & seedlings","Crops & harvested produce","Grain & feed","Fertiliser & soil products (regulated products subject to law)","Forestry equipment","Timber & wood products","Dairy & livestock equipment","Farm buildings & storage","Aquaculture equipment","Agricultural services","Fresh produce","Packaged food","Bakery & confectionery supplies","Meat & seafood trade (licensed where required)","Dairy products","Non-alcoholic beverages","Food ingredients","Wholesale food lots","Restaurant & catering supplies","Food processing equipment","Cold storage & refrigeration","Commercial kitchen equipment","Wholesale consumer goods","Bulk household products","Wholesale electronics","Wholesale clothing & textiles","Wholesale footwear & accessories","Food & beverage wholesale lots","Agricultural commodities","Industrial raw materials","Manufacturing components & supplies","Construction materials in bulk","Packaging materials wholesale","Surplus inventory & excess stock","Warehouse stock & overstock","Liquidation & clearance stock","Pallet lots & container loads","Import services & sourcing agents","Export-ready products","International suppliers & manufacturers","Distributors & wholesale networks","Trade representation & agency agreements"] },
  { title:"Business, office & commerce", icon:"07", description:"Companies, franchises, startups, investment opportunities, international trade, retail, office and professional equipment.", subs:["Businesses for sale","Companies for acquisition","Small & medium enterprises","Retail businesses","Restaurants & cafes","Hotels & hospitality businesses","Manufacturing companies","Distribution businesses","Logistics companies","Online businesses & domains","Franchises & licences","Business divisions & branches","Business assets & equipment","Commercial partnerships","Joint ventures","Business succession opportunities","Office furniture","Meeting room equipment","Retail shelving & displays","Point-of-sale equipment","Cash handling equipment","Commercial printers","Security & access systems (lawful use)","Hotel equipment","Restaurant equipment","Medical practice furniture","Dental equipment (licensed where required)","Laboratory equipment","School & university equipment","Fire detection systems","Fire suppression equipment","Commercial fire extinguishers","Sprinkler systems & components","Emergency lighting","Evacuation & signage systems","Industrial protective clothing","Personal protective equipment","Workplace safety equipment","Fall protection systems","Gas detection equipment","Environmental monitoring sensors","Access control systems","CCTV systems for lawful use","Alarm & monitoring systems","Perimeter safety systems","Security doors & access hardware","Fire safety contractors","Health & safety consulting","Safety inspection services","Event equipment rental","Furniture & office equipment rental","Startups for sale","Early-stage startups","Technology startups","Internet & digital startups","E-commerce startups","Innovative & deep-tech startups","Startups seeking investors","Startup equity & share offerings","Startup co-development & partnerships","Startup accelerators & incubators","Commercial investment opportunities","Business investment projects","International trade deals","Import & export businesses","Distribution agreements & networks","Wholesale & distribution companies","Supplier and buyer requests","Commercial joint ventures","Business partnerships & strategic alliances","Trade representation agreements","Cross-border sourcing & procurement","Business assets and divisions for acquisition" ] },
  { title:"Art, antiques & specialist assets", icon:"08", description:"Artworks, antiques, collections, luxury and specialist lawful assets.", subs:["Paintings & drawings","Sculptures & installations","Photography & prints","Antique furniture","Antique clocks & watches","Coins & banknotes","Stamps & philately","Rare books & manuscripts","Historical objects","Decorative arts","Vintage design","Collectible vehicles","Memorabilia","Luxury collectibles","Art galleries & collections","Musical instruments & rare pieces","Commercial licences & permits where transferable","Domains & digital business assets","Intellectual property rights where transferable","Industrial designs & patents","Professional collections","Specialist machinery","Surplus & liquidation assets","Auction lots","Salvage & reclaimed materials","Other lawful goods, assets and services"] },
  { title:"Services, jobs & professional work", icon:"09", description:"Professional, local, business and employment services.", subs:["Professional consulting","Legal & accounting services (licensed where required)","Engineering & architecture","IT & software services","Marketing & creative services","Repair & maintenance","Cleaning & facility services","Transport & delivery services","Education & training","Healthcare services (licensed providers only)","Hospitality services","Skilled trades","Jobs & vacancies","Freelance & contract work","Recruitment services"] },
  { title:"Travel, hospitality & leisure", icon:"10", description:"Accommodation, travel, hospitality, events and leisure.", subs:["Hotels & resorts","Guest houses","Travel services","Tour operators","Event venues","Conference facilities","Event production equipment","Catering equipment","Theme & leisure parks","Recreation facilities","Holiday rentals","Tourism businesses"] },
  { title:"Healthcare & laboratory", icon:"11", description:"Medical, healthcare, laboratory and clinical equipment.", subs:["Medical clinics & practices","Hospitals & healthcare facilities","Dental clinics & practices","Diagnostic laboratories","Medical imaging equipment","Patient monitoring equipment","Surgical instruments & equipment","Medical furniture & facility fit-outs","Rehabilitation equipment","Physiotherapy equipment","Mobility aids & accessibility equipment","Optical equipment & supplies","Laboratory instruments","Scientific testing equipment","Medical consumables (authorised trade)","Healthcare IT systems","Veterinary clinics & facilities","Medical facility property","Healthcare businesses for sale","Licensed healthcare services"] }
];
const categoryTitles: Record<string, string[]> = {"en":["Real estate & property","Vehicles, transport & aviation","Industry, machinery & construction","Electronics & technology","Home, lifestyle & personal goods","Agriculture, food & forestry","Business, office & commerce","Art, antiques & specialist assets","Services, jobs & professional work","Travel, hospitality & leisure","Healthcare & laboratory"],"ru":["Недвижимость и объекты","Транспорт, автомобили и авиация","Промышленность, оборудование и строительство","Электроника и технологии","Дом, стиль жизни и личные товары","Сельское хозяйство, продукты и лес","Бизнес, офис и торговля","Искусство, антиквариат и особые активы","Услуги, работа и профессии","Путешествия, гостеприимство и отдых","Здравоохранение и лаборатории"],"ar":["العقارات والممتلكات","المركبات والنقل والطيران","الصناعة والآلات والإنشاءات","الإلكترونيات والتكنولوجيا","المنزل ونمط الحياة والسلع الشخصية","الزراعة والأغذية والغابات","الأعمال والمكاتب والتجارة","الفنون والتحف والأصول المتخصصة","الخدمات والوظائف والمهن","السفر والضيافة والترفيه","الرعاية الصحية والمختبرات"],"zh":["房地产与物业","车辆、运输与航空","工业、机械与建筑","电子产品与科技","家居、生活方式与个人用品","农业、食品与林业","商业、办公与贸易","艺术、古董与专业资产","服务、工作与职业","旅行、酒店与休闲","医疗保健与实验室"],"es":["Inmuebles y propiedades","Vehículos, transporte y aviación","Industria, maquinaria y construcción","Electrónica y tecnología","Hogar, estilo de vida y artículos personales","Agricultura, alimentación y silvicultura","Negocios, oficina y comercio","Arte, antigüedades y activos especializados","Servicios, empleo y profesiones","Viajes, hostelería y ocio","Salud y laboratorios"],"fr":["Immobilier et propriétés","Véhicules, transport et aviation","Industrie, machines et construction","Électronique et technologie","Maison, style de vie et biens personnels","Agriculture, alimentation et foresterie","Entreprises, bureaux et commerce","Art, antiquités et actifs spécialisés","Services, emplois et professions","Voyages, hôtellerie et loisirs","Santé et laboratoires"],"de":["Immobilien & Grundstücke","Fahrzeuge, Transport & Luftfahrt","Industrie, Maschinen & Bauwesen","Elektronik & Technologie","Wohnen, Lifestyle & persönliche Güter","Landwirtschaft, Lebensmittel & Forstwirtschaft","Unternehmen, Büro & Handel","Kunst, Antiquitäten & Spezialwerte","Dienstleistungen, Jobs & Berufe","Reisen, Gastgewerbe & Freizeit","Gesundheit & Labore"],"tr":["Gayrimenkul ve mülkler","Araçlar, taşımacılık ve havacılık","Sanayi, makineler ve inşaat","Elektronik ve teknoloji","Ev, yaşam tarzı ve kişisel ürünler","Tarım, gıda ve ormancılık","İşletme, ofis ve ticaret","Sanat, antika ve özel varlıklar","Hizmetler, işler ve meslekler","Seyahat, konaklama ve eğlence","Sağlık ve laboratuvar"]};
const localizedPropertySubs: Record<string, string[]> = {
  "en": [
    "Apartments & flats",
    "Houses, villas & townhouses",
    "Luxury & holiday homes",
    "Rooms & shared accommodation",
    "Residential land & plots",
    "Commercial buildings",
    "Offices & business centres",
    "Shops & retail premises",
    "Shopping centres",
    "Hotels, resorts & guest houses",
    "Restaurants & hospitality premises",
    "Warehouses & distribution centres",
    "Factories & industrial buildings",
    "Industrial parks & logistics sites",
    "Agricultural land & farms",
    "Forests & woodland (where lawful)",
    "Development land & projects",
    "Parking spaces & garages",
    "Property for sale",
    "Property for rent & lease",
    "Residential property rentals",
    "Commercial property leases",
    "Industrial property rentals",
    "Factory & production facility leases",
    "Office space rentals",
    "Retail premises leases",
    "Warehouse & storage rentals"
  ],
  "ru": [
    "Квартиры и апартаменты",
    "Дома, виллы и таунхаусы",
    "Элитная и загородная недвижимость",
    "Комнаты и совместная аренда жилья",
    "Земельные участки под жильё",
    "Коммерческие здания",
    "Офисы и бизнес-центры",
    "Магазины и торговые помещения",
    "Торговые центры",
    "Отели, курорты и гостевые дома",
    "Рестораны и помещения для общепита",
    "Склады и распределительные центры",
    "Заводы и промышленные здания",
    "Промышленные парки и логистические площадки",
    "Сельскохозяйственные земли и фермы",
    "Леса и лесные угодья (где разрешено законом)",
    "Земля под застройку и девелоперские проекты",
    "Парковочные места и гаражи",
    "Недвижимость на продажу",
    "Недвижимость в аренду и лизинг",
    "Аренда жилой недвижимости",
    "Аренда коммерческой недвижимости",
    "Аренда промышленной недвижимости",
    "Аренда заводов и производственных объектов",
    "Аренда офисных помещений",
    "Аренда торговых помещений",
    "Аренда складов и мест хранения"
  ],
  "es": [
    "Apartamentos y pisos",
    "Casas, villas y adosados",
    "Viviendas de lujo y vacacionales",
    "Habitaciones y alojamiento compartido",
    "Terrenos y parcelas residenciales",
    "Edificios comerciales",
    "Oficinas y centros empresariales",
    "Tiendas y locales comerciales",
    "Centros comerciales",
    "Hoteles, complejos turísticos y casas de huéspedes",
    "Restaurantes y locales de hostelería",
    "Almacenes y centros de distribución",
    "Fábricas y edificios industriales",
    "Parques industriales y centros logísticos",
    "Terrenos agrícolas y fincas",
    "Bosques y terrenos forestales (cuando sea legal)",
    "Terrenos para desarrollo y proyectos inmobiliarios",
    "Plazas de aparcamiento y garajes",
    "Inmuebles en venta",
    "Inmuebles en alquiler y arrendamiento",
    "Alquiler de inmuebles residenciales",
    "Arrendamiento de inmuebles comerciales",
    "Alquiler de inmuebles industriales",
    "Alquiler de fábricas e instalaciones productivas",
    "Alquiler de oficinas",
    "Alquiler de locales comerciales",
    "Alquiler de almacenes y espacios de almacenamiento"
  ],
  "fr": [
    "Appartements et logements",
    "Maisons, villas et maisons de ville",
    "Résidences de luxe et de vacances",
    "Chambres et logements partagés",
    "Terrains et parcelles résidentiels",
    "Bâtiments commerciaux",
    "Bureaux et centres d’affaires",
    "Magasins et locaux commerciaux",
    "Centres commerciaux",
    "Hôtels, complexes touristiques et maisons d’hôtes",
    "Restaurants et locaux de restauration",
    "Entrepôts et centres de distribution",
    "Usines et bâtiments industriels",
    "Parcs industriels et plateformes logistiques",
    "Terres agricoles et exploitations",
    "Forêts et terrains boisés (dans le respect de la loi)",
    "Terrains à aménager et projets immobiliers",
    "Places de stationnement et garages",
    "Biens immobiliers à vendre",
    "Biens immobiliers à louer et en crédit-bail",
    "Locations de biens résidentiels",
    "Locations de biens commerciaux",
    "Locations de biens industriels",
    "Location d’usines et de sites de production",
    "Location de bureaux",
    "Location de locaux commerciaux",
    "Location d’entrepôts et d’espaces de stockage"
  ],
  "de": [
    "Wohnungen und Apartments",
    "Häuser, Villen und Reihenhäuser",
    "Luxus- und Ferienimmobilien",
    "Zimmer und Wohngemeinschaften",
    "Baugrundstücke für Wohnzwecke",
    "Gewerbegebäude",
    "Büros und Geschäftszentren",
    "Geschäfte und Einzelhandelsflächen",
    "Einkaufszentren",
    "Hotels, Resorts und Gästehäuser",
    "Restaurants und Gastronomieflächen",
    "Lager- und Verteilzentren",
    "Fabriken und Industriegebäude",
    "Industrieparks und Logistikstandorte",
    "Landwirtschaftliche Flächen und Höfe",
    "Wälder und Forstflächen (soweit gesetzlich zulässig)",
    "Baugrundstücke und Entwicklungsprojekte",
    "Stellplätze und Garagen",
    "Immobilien zum Verkauf",
    "Immobilien zur Miete und Pacht",
    "Mietwohnungen und Wohnimmobilien",
    "Gewerbeimmobilien zur Miete",
    "Industrieimmobilien zur Miete",
    "Fabriken und Produktionsstätten zur Miete",
    "Büroflächen zur Miete",
    "Ladenflächen zur Miete",
    "Lagerflächen zur Miete"
  ],
  "tr": [
    "Daireler ve apartman daireleri",
    "Evler, villalar ve sıra evler",
    "Lüks ve tatil konutları",
    "Odalar ve paylaşımlı konaklama",
    "Konut arsaları ve parseller",
    "Ticari binalar",
    "Ofisler ve iş merkezleri",
    "Mağazalar ve perakende alanları",
    "Alışveriş merkezleri",
    "Oteller, tatil köyleri ve konukevleri",
    "Restoranlar ve konaklama işletmesi alanları",
    "Depolar ve dağıtım merkezleri",
    "Fabrikalar ve endüstriyel binalar",
    "Sanayi parkları ve lojistik alanlar",
    "Tarım arazileri ve çiftlikler",
    "Ormanlar ve ağaçlık alanlar (yasal olduğu yerlerde)",
    "İmar arazileri ve geliştirme projeleri",
    "Otopark yerleri ve garajlar",
    "Satılık gayrimenkuller",
    "Kiralık ve kiraya verilecek gayrimenkuller",
    "Konut kiralama",
    "Ticari gayrimenkul kiralama",
    "Endüstriyel gayrimenkul kiralama",
    "Fabrika ve üretim tesisi kiralama",
    "Ofis alanı kiralama",
    "Mağaza ve perakende alanı kiralama",
    "Depo ve depolama alanı kiralama"
  ],
  "zh": [
    "公寓与住宅单元",
    "独栋住宅、别墅与联排住宅",
    "豪华住宅与度假房产",
    "房间与合租住房",
    "住宅用地与地块",
    "商业建筑",
    "办公室与商务中心",
    "商铺与零售场所",
    "购物中心",
    "酒店、度假村与宾馆",
    "餐厅与餐饮经营场所",
    "仓库与配送中心",
    "工厂与工业建筑",
    "工业园区与物流园区",
    "农业用地与农场",
    "森林与林地（符合法律规定）",
    "开发用地与地产开发项目",
    "停车位与车库",
    "待售房产",
    "出租与租赁房产",
    "住宅出租",
    "商业房产租赁",
    "工业房产租赁",
    "工厂与生产设施租赁",
    "办公空间租赁",
    "零售商铺租赁",
    "仓库与储存空间租赁"
  ],
  "ar": [
    "شقق ووحدات سكنية",
    "منازل وفلل ومنازل متلاصقة",
    "عقارات فاخرة ومنازل للعطلات",
    "غرف وسكن مشترك",
    "أراضٍ وقطع سكنية",
    "مبانٍ تجارية",
    "مكاتب ومراكز أعمال",
    "متاجر ومحال للبيع بالتجزئة",
    "مراكز تسوق",
    "فنادق ومنتجعات ودور ضيافة",
    "مطاعم ومرافق ضيافة",
    "مستودعات ومراكز توزيع",
    "مصانع ومبانٍ صناعية",
    "مجمعات صناعية ومواقع لوجستية",
    "أراضٍ زراعية ومزارع",
    "غابات وأراضٍ حرجية (حيث يسمح القانون)",
    "أراضٍ للتطوير ومشروعات عقارية",
    "مواقف سيارات ومرائب",
    "عقارات للبيع",
    "عقارات للإيجار والتأجير طويل الأجل",
    "إيجار العقارات السكنية",
    "إيجار العقارات التجارية",
    "إيجار العقارات الصناعية",
    "إيجار المصانع ومرافق الإنتاج",
    "إيجار المساحات المكتبية",
    "إيجار المحال التجارية",
    "إيجار المستودعات ومساحات التخزين"
  ]
};


const localizedStartupSubs: Record<string, string[]> = {
  en: ["Startups for sale","Early-stage startups","Technology startups","Internet & digital startups","E-commerce startups","Innovative & deep-tech startups","Startups seeking investors","Startup equity & share offerings","Startup co-development & partnerships","Startup accelerators & incubators"],
  ru: ["Стартапы на продажу","Стартапы на ранней стадии","Технологические стартапы","Интернет- и цифровые стартапы","Стартапы в сфере электронной коммерции","Инновационные и deep-tech стартапы","Стартапы, ищущие инвесторов","Продажа долей и акций стартапов","Совместная разработка и партнёрства стартапов","Акселераторы и инкубаторы стартапов"],
  ar: ["شركات ناشئة للبيع","شركات ناشئة في مراحلها المبكرة","شركات ناشئة تكنولوجية","شركات ناشئة للإنترنت والمنتجات الرقمية","شركات ناشئة للتجارة الإلكترونية","شركات ناشئة مبتكرة وتقنيات عميقة","شركات ناشئة تبحث عن مستثمرين","حصص وأسهم الشركات الناشئة","التطوير المشترك والشراكات للشركات الناشئة","مسرّعات وحاضنات الشركات الناشئة"],
  zh: ["待售初创企业","早期初创企业","科技初创企业","互联网与数字初创企业","电子商务初创企业","创新型与深科技初创企业","寻求投资者的初创企业","初创企业股权与股份转让","初创企业联合开发与合作","初创企业加速器与孵化器"],
  es: ["Startups en venta","Startups en etapa inicial","Startups tecnológicas","Startups de internet y digitales","Startups de comercio electrónico","Startups innovadoras y de tecnología profunda","Startups que buscan inversores","Participaciones y acciones de startups","Codesarrollo y alianzas de startups","Aceleradoras e incubadoras de startups"],
  fr: ["Startups à vendre","Startups en phase de démarrage","Startups technologiques","Startups Internet et numériques","Startups de commerce électronique","Startups innovantes et deep tech","Startups à la recherche d’investisseurs","Parts et actions de startups","Co-développement et partenariats de startups","Accélérateurs et incubateurs de startups"],
  de: ["Start-ups zum Verkauf","Start-ups in der Frühphase","Technologie-Start-ups","Internet- und Digital-Start-ups","E-Commerce-Start-ups","Innovative und Deep-Tech-Start-ups","Start-ups auf Investorensuche","Anteile und Aktien von Start-ups","Co-Entwicklung und Partnerschaften von Start-ups","Start-up-Acceleratoren und Inkubatoren"],
  tr: ["Satılık girişimler","Erken aşama girişimler","Teknoloji girişimleri","İnternet ve dijital girişimler","E-ticaret girişimleri","Yenilikçi ve derin teknoloji girişimleri","Yatırımcı arayan girişimler","Girişim hisseleri ve payları","Girişim ortak geliştirme ve iş birlikleri","Girişim hızlandırıcıları ve kuluçka merkezleri"]
};

const tradeTypes = ["For sale","Wanted / buying","For rent / lease","Exchange / barter","New","Used / pre-owned","Private seller","Company","Manufacturer","Dealer"];
export default function CategoriesPage() {
  const { t, language } = useLanguage();
  const localizedTitles = categoryTitles[language] ?? categoryTitles.en;
  const descriptionTemplate = {"en":"Explore goods, services and commercial assets in {category}.","ru":"Изучите товары, услуги и коммерческие активы в категории «{category}».","ar":"استكشف السلع والخدمات والأصول التجارية ضمن فئة {category}.","zh":"浏览“{category}”类别中的商品、服务和商业资产。","es":"Explora bienes, servicios y activos comerciales de {category}.","fr":"Découvrez les biens, services et actifs commerciaux de la catégorie {category}.","de":"Entdecken Sie Waren, Dienstleistungen und Geschäftsvermögen in der Kategorie {category}.","tr":"{category} kategorisindeki ürünleri, hizmetleri ve ticari varlıkları keşfedin."}[language] ?? {"en":"Explore goods, services and commercial assets in {category}.","ru":"Изучите товары, услуги и коммерческие активы в категории «{category}».","ar":"استكشف السلع والخدمات والأصول التجارية ضمن فئة {category}.","zh":"浏览“{category}”类别中的商品、服务和商业资产。","es":"Explora bienes, servicios y activos comerciales de {category}.","fr":"Découvrez les biens, services et actifs commerciaux de la catégorie {category}.","de":"Entdecken Sie Waren, Dienstleistungen und Geschäftsvermögen in der Kategorie {category}.","tr":"{category} kategorisindeki ürünleri, hizmetleri ve ticari varlıkları keşfedin."}.en;
  const [query,setQuery] = useState("");
  const [expanded,setExpanded] = useState<number[]>([]);
  const totalSubcategories = groups.reduce((total,group)=>total+group.subs.length,0);
  const allExpanded = expanded.length === groups.length;
  const filtered = useMemo(() => {
    const q=query.trim().toLowerCase();
    if(!q) return groups;
    return groups.filter((g,i) => (g.title+" "+localizedTitles[i]+" "+g.description+" "+g.subs.join(" ")+" "+(i===0?(localizedPropertySubs[language]??localizedPropertySubs.en).join(" "):i===6?(localizedStartupSubs[language]??localizedStartupSubs.en).join(" "):"")).toLowerCase().includes(q));
  },[query,localizedTitles,language]);
  function toggle(index:number){setExpanded(current=>current.includes(index)?current.filter(x=>x!==index):[...current,index]);}
  function toggleAll(){setExpanded(allExpanded?[]:groups.map((_,index)=>index));}
  return <main className="directory-page">
    <header className="site-header"><Link href="/" className="brand">MASU<span>.</span></Link><nav className="main-nav"><Link href="/#vision">{t("vision")}</Link><Link href="/categories">{t("categories")}</Link><Link href="/listings">{t("navListings")}</Link><Link href="/sell">{t("navSell")}</Link><Link href="/#global">{t("global")}</Link><Link href="/#about">{t("about")}</Link></nav><div className="header-tools"><LanguageSwitcher/><Link className="header-cta" href="/">{t("home")} <span>↗</span></Link></div></header>
    <section className="directory-hero"><p className="eyebrow">{t("catEyebrow")}</p><h1>{t("catHero")}<br/><em>{t("catHero2")}</em></h1><p>{t("catIntro")}</p><div className="directory-stats"><span><b>{groups.length}</b> {t("majorGroups")}</span><span><b>{totalSubcategories}</b> {t("subcategoriesTotal")}</span><span><b>{t("worldwide")}</b></span></div><div className="directory-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("search")} aria-label={t("search")}/>{query&&<button type="button" className="directory-clear" onClick={()=>setQuery("")}>{t("clearSearch")}</button>}<kbd>{filtered.length} {t("results")}</kbd></div></section>
    <section className="directory-trade"><div><p className="eyebrow">{t("tradeEyebrow")}</p><h2>{t("tradeTitle")}<br/><em>{t("tradeTitle2")}</em></h2></div><div className="trade-tags">{t("tradeOptions").split("|").map(x=><span key={x}>{x}</span>)}</div></section>
    <section className="directory-list"><div className="directory-list-heading"><div><p className="eyebrow">{t("directoryEyebrow")}</p><h2>{query ? t("searchResults") : t("directoryTitle")}</h2><p className="directory-total">{totalSubcategories} {t("subcategoriesTotal")}</p></div><div className="directory-list-actions"><p>{t("directoryHelp")}</p><button type="button" className="directory-expand-all" onClick={toggleAll}>{allExpanded?t("collapseAll"):t("allCategories")}</button></div></div>
      {filtered.length===0 ? <div className="directory-empty">{t("noMatch")}</div> : <div className="directory-grid">{filtered.map(group=>{const index=groups.indexOf(group);const isOpen=expanded.includes(index)||!!query;return <article className={"directory-card"+(isOpen?" is-open":"")} key={group.title}><button className="directory-card-toggle" onClick={()=>toggle(index)} aria-expanded={isOpen}><span className="directory-card-number">{group.icon} / {t("categoryLabel")}</span><span className="directory-toggle-icon">{isOpen?"−":"+"}</span><h3>{localizedTitles[index]}</h3><p className="directory-intro">{descriptionTemplate.replace("{category}", localizedTitles[index])}</p><span className="directory-subcount">{group.subs.length} {t("subcategories")} <span>{isOpen?"—":"·  "+t("explore")}</span></span></button>{isOpen&&<ul className="directory-items">{group.subs.map((item,subIndex)=>{const label=index===0?(localizedPropertySubs[language]??localizedPropertySubs.en)[subIndex]:index===6&&subIndex>=groups[index].subs.length-10?(localizedStartupSubs[language]??localizedStartupSubs.en)[subIndex-(groups[index].subs.length-10)]:item;return (!query||item.toLowerCase().includes(query.toLowerCase())||label.toLowerCase().includes(query.toLowerCase())||group.title.toLowerCase().includes(query.toLowerCase())||localizedTitles[index].toLowerCase().includes(query.toLowerCase()))?<li key={item}>{label}</li>:null;})}</ul>}</article>})}</div>}
    </section>
    <section className="directory-legal"><p className="eyebrow">{t("legalEyebrow")}</p><h2>{t("legalTitle")}<br/><em>{t("legalTitle2")}</em></h2><p>{t("legalText")}</p><p className="directory-disclaimer">{t("disclaimer")}</p></section>
    <footer className="lux-footer"><Link href="/" className="brand">MASU<span>.</span></Link><span>{t("globalTag")}</span><span>© {new Date().getFullYear()} MASU</span></footer>
  </main>;
}