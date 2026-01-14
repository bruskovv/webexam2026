let myMap;
let placemarks = [];
let clusterer;

const resources = [
    {
        id: 1,
        name: 'РГБЛИ (РУДН)',
        type: 'library',
        coords: [55.9995, 37.5159],
        address: 'ул. Никольская, 1, Москва',
        hours: 'Пн-Пт: 10:00-20:00, Сб-Вс: 10:00-18:00',
        phone: '+7 (495) 123-45-67',
        description: 'Российская государственная библиотека иностранной литературы. Книги на 100+ языках мира.'
    },
    {
        id: 2,
        name: 'LingvoStart Café',
        type: 'cafe',
        coords: [55.8192, 37.4364],
        address: 'Ленинградское шоссе, 54, Москва',
        hours: 'Ежедневно: 08:00-22:00',
        phone: '+7 (495) 234-56-78',
        description: 'Языковое кафе ЛингваСтарт для практики английского, немецкого, французского и других языков.'
    },
    {
        id: 3,
        name: 'Московский государственный университет (МГУ)',
        type: 'education',
        coords: [55.7047, 37.5307],
        address: 'Ломоносовский пр-т, 27, Москва',
        hours: 'Пн-Пт: 9:00-18:00',
        phone: '+7 (495) 939-10-00',
        description: 'Филологический факультет МГУ. Курсы иностранных языков и программы для всех уровней.'
    },
    {
        id: 4,
        name: 'ЛингваСтарт Language Center',
        type: 'private',
        coords: [55.8192, 37.4364],
        address: 'Ленинградское шоссе, 54, Москва',
        hours: 'Пн-Пт: 9:00-21:00, Сб-Вс: 10:00-19:00',
        phone: '+7 (495) 333-22-11',
        description: 'Языковой центр ЛингваСтарт. Групповые и индивидуальные занятия с носителями языка.'
    },
    {
        id: 5,
        name: 'Дом русского зарубежья',
        type: 'community',
        coords: [55.7532, 37.6198],
        address: 'Никитский бульвар, 5, Москва',
        hours: 'Вт-Сб: 11:00-19:00',
        phone: '+7 (495) 290-28-52',
        description: 'Культурный центр с бесплатными языковыми клубами и лекциями по иностранным языкам.'
    },
    {
        id: 6,
        name: 'Российская государственная библиотека',
        type: 'library',
        coords: [55.7522, 37.6173],
        address: 'Воскресенская пл., 1/3, Москва (б-ка им. Ленина)',
        hours: 'Пн-Пт: 9:00-21:00, Сб-Вс: 10:00-18:00',
        phone: '+7 (495) 299-47-01',
        description: 'Крупнейшая библиотека России с отделом иностранной литературы и электронными ресурсами.'
    },
    {
        id: 7,
        name: 'Polyglot Moscow Hub',
        type: 'cafe',
        coords: [55.7758, 37.6161],
        address: 'Тверская ул., 12, Москва',
        hours: 'Пн-Вс: 12:00-23:00',
        phone: '+7 (495) 987-65-43',
        description: 'Международный языковой хаб. Встречи по 25+ языкам, speed-talking и тематические вечера.'
    },
    {
        id: 8,
        name: 'BKC-IH Moscow',
        type: 'private',
        coords: [55.7661, 37.6317],
        address: 'ул. Большая Полянка, 51/53, Москва',
        hours: 'Пн-Пт: 9:00-21:00, Сб: 10:00-18:00',
        phone: '+7 (495) 980-58-49',
        description: 'British Language Centre. Подготовка к IELTS, TOEFL, Cambridge exams.'
    },
    {
        id: 9,
        name: 'МГЛУ им. Мориса Тореза',
        type: 'education',
        coords: [55.8914, 37.5878],
        address: 'ул. Остоженка, 38, Москва',
        hours: 'Пн-Пт: 9:00-18:00',
        phone: '+7 (495) 245-98-76',
        description: 'Московский государственный лингвистический университет. 35 языков обучения.'
    },
    {
        id: 10,
        name: 'ЦТИ "Точка"',
        type: 'community',
        coords: [55.7700, 37.6100],
        address: 'Сыромятнический пер., 10, Москва',
        hours: 'Ежедневно: 10:00-22:00',
        phone: '+7 (495) 621-00-89',
        description: 'Арт-кластер с языковыми воркшопами, разговорными клубами и культурными событиями.'
    }
];

function initMap() {
    ymaps.ready(() => {
        myMap = new ymaps.Map('map', {
            center: [55.8192, 37.4364],
            zoom: 12,
            controls: ['zoomControl', 'fullscreenControl', 'geolocationControl']
        });

        clusterer = new ymaps.Clusterer({
            preset: 'islands#invertedGreenClusterIcons',
            groupByCoordinates: false,
            clusterDisableClickZoom: false,
            clusterHideIconOnBalloonOpen: false,
            geoObjectHideIconOnBalloonOpen: false
        });

        createPlacemarks(resources);
        initMapListeners();
    });
}

function createPlacemarks(data) {
    placemarks.forEach(pm => myMap.geoObjects.remove(pm));
    placemarks = [];
    clusterer.removeAll();

    data.forEach(resource => {
        const placemark = new ymaps.Placemark(
            resource.coords,
            {
                balloonContentHeader: `<h6 class="mb-2">${resource.name}</h6>`,
                balloonContentBody: `
                    <div style="max-width: 300px;">
                        <p class="mb-2"><strong>Тип:</strong> ${getTypeText(resource.type)}</p>
                        <p class="mb-2"><strong>Адрес:</strong> ${resource.address}</p>
                        <p class="mb-2"><strong>Часы работы:</strong> ${resource.hours}</p>
                        <p class="mb-2"><strong>Телефон:</strong> <a href="tel:${resource.phone}">${resource.phone}</a></p>
                        <p class="mb-0"><strong>Описание:</strong> ${resource.description}</p>
                    </div>
                `,
                hintContent: resource.name
            },
            {
                preset: getIconPreset(resource.type),
                iconColor: getIconColor(resource.type)
            }
        );

        placemarks.push(placemark);
        clusterer.add(placemark);
    });

    myMap.geoObjects.add(clusterer);
}

function getIconPreset(type) {
    const presets = {
        'education': 'islands#blueEducationIcon',
        'community': 'islands#orangeCommunityIcon',
        'library': 'islands#greenLibraryIcon',
        'private': 'islands#violetPrivateIcon',
        'cafe': 'islands#redCafeIcon'
    };
    return presets[type] || 'islands#grayIcon';
}

function getIconColor(type) {
    const colors = {
        'education': '#3b5998',
        'community': '#ff6b35',
        'library': '#2ecc71',
        'private': '#9b59b6',
        'cafe': '#e74c3c'
    };
    return colors[type] || '#808080';
}

function getTypeText(type) {
    const types = {
        'education': 'Образовательное учреждение',
        'community': 'Общественный центр',
        'library': 'Публичная библиотека',
        'private': 'Частный языковой центр',
        'cafe': 'Языковое кафе/клуб'
    };
    return types[type] || type;
}

function filterResources() {
    const searchText = document.getElementById('resource-search').value.toLowerCase();
    const typeFilter = document.getElementById('resource-type-filter').value;

    let filtered = resources;

    if (searchText) {
        filtered = filtered.filter(r => 
            r.name.toLowerCase().includes(searchText) ||
            r.address.toLowerCase().includes(searchText) ||
            r.description.toLowerCase().includes(searchText)
        );
    }

    if (typeFilter) {
        filtered = filtered.filter(r => r.type === typeFilter);
    }

    createPlacemarks(filtered);

    if (filtered.length > 0) {
        const bounds = filtered.map(r => r.coords);
        myMap.setBounds(myMap.geoObjects.getBounds(), {
            checkZoomRange: true,
            zoomMargin: 50
        });
    }
}

function resetMap() {
    document.getElementById('resource-search').value = '';
    document.getElementById('resource-type-filter').selectedIndex = 0;
    createPlacemarks(resources);
    myMap.setCenter([59.9311, 30.3609], 12);
}

function initMapListeners() {
    document.getElementById('search-on-map').addEventListener('click', filterResources);
    document.getElementById('reset-map').addEventListener('click', resetMap);
    
    document.getElementById('resource-search').addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            filterResources();
        }
    });
}

if (typeof ymaps !== 'undefined') {
    initMap();
}