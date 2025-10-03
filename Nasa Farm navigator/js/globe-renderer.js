/**
 * NASA Farm Navigator - Globe using Cesium Ion
 */

class GlobeRenderer {
    constructor() {
        this.isInitialized = false;
        this.selectedLocation = null;
        this.locations = this.getLocationData();
    }

    initializeGlobe() {
    if (this.isInitialized) return;
    
    const container = document.getElementById('globeViewer');
    if (!container) {
        console.error('❌ Globe container not found!');
        return;
    }

    console.log('🌍 Loading interactive map...');
    
    // Create Leaflet map
    container.innerHTML = `
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <div id="leafletMap" style="width: 100%; height: 100%; border-radius: 16px;"></div>
    `;
    
    // Load Leaflet if not already loaded
    if (typeof L === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.onload = () => this.createMap();
        document.head.appendChild(script);
    } else {
        this.createMap();
    }
    
    this.isInitialized = true;
}

createMap() {
    const mapElement = document.getElementById('leafletMap');
    if (!mapElement) return;
    
    // Initialize map centered on world view
    const map = L.map('leafletMap', {
        center: [25, 30],
        zoom: 2,
        minZoom: 2,
        maxZoom: 10,
        worldCopyJump: true
    });
    
    // Add satellite tile layer (NASA GIBS)
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        maxZoom: 18
    }).addTo(map);
    
    // Add country labels overlay
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);
    
    // Define locations with EXACT coordinates
    const locations = [
        {
            id: 'dhaka',
            name: 'Dhaka, Bangladesh',
            coords: [23.8103, 90.4125],
            flag: '🇧🇩',
            type: 'Urban rooftop farming',
            color: '#10b981'
        },
        {
            id: 'chittagong',
            name: 'Chittagong, Bangladesh',
            coords: [22.3569, 91.8311],
            flag: '🇧🇩',
            type: 'Coastal agriculture',
            color: '#10b981'
        },
        {
            id: 'iowa',
            name: 'Iowa, USA',
            coords: [42.0308, -93.6091],
            flag: '🇺🇸',
            type: 'Traditional corn farming',
            color: '#f59e0b'
        },
        {
            id: 'california',
            name: 'California, USA',
            coords: [37.6017, -121.3017],
            flag: '🇺🇸',
            type: 'Sustainable agriculture',
            color: '#f59e0b'
        }
    ];
    
    // Add markers for each location
    locations.forEach(loc => {
        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: `
                <div class="marker-pin" style="background: ${loc.color};">
                    <span class="marker-flag">${loc.flag}</span>
                </div>
                <div class="marker-pulse" style="background: ${loc.color};"></div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });
        
        const marker = L.marker(loc.coords, { icon: customIcon }).addTo(map);
        
        // Add popup
        marker.bindPopup(`
            <div class="location-popup">
                <h3>${loc.flag} ${loc.name}</h3>
                <p class="location-type">${loc.type}</p>
                <button class="btn btn--primary btn--sm" onclick="selectLocationFromList('${loc.id}')">
                    Select Location
                </button>
            </div>
        `);
        
        // Open popup on hover
        marker.on('mouseover', function() {
            this.openPopup();
        });
        
        // Click to select
        marker.on('click', function() {
            selectLocationFromList(loc.id);
        });
    });
    
    console.log('✅ Interactive map loaded with', locations.length, 'locations');
}

getLocationData() {
    return {
        bangladesh: [
            {
                id: 'dhaka',
                name: 'Dhaka',
                country: 'Bangladesh',
                coordinates: [90.4125, 23.8103],
                type: 'urban-rooftop',
                climate: 'Tropical monsoon',
                crops: ['lettuce', 'tomatoes', 'herbs', 'spinach'],
                challenges: ['Urban pollution', 'Limited space', 'Water quality'],
                advantages: ['Year-round growing', 'Direct market access', 'Reduced transport costs']
            },
            {
                id: 'chittagong',
                name: 'Chittagong',
                country: 'Bangladesh',
                coordinates: [91.8311, 22.3569],
                type: 'coastal-agriculture',
                climate: 'Tropical monsoon',
                crops: ['rice', 'vegetables', 'fruits'],
                challenges: ['Salt water intrusion', 'Cyclones', 'Flooding'],
                advantages: ['Fertile delta soil', 'High rainfall', 'Multiple growing seasons']
            }
        ],
        usa: [
            {
                id: 'iowa',
                name: 'Iowa',
                country: 'United States',
                coordinates: [-93.6091, 42.0308],
                type: 'traditional-farming',
                climate: 'Continental',
                crops: ['corn', 'soybeans', 'oats'],
                challenges: ['Extreme weather', 'Soil erosion', 'Market volatility'],
                advantages: ['Rich soil', 'Advanced technology', 'Strong infrastructure']
            },
            {
                id: 'california',
                name: 'California Central Valley',
                country: 'United States',
                coordinates: [-121.3017, 37.6017],
                type: 'sustainable-agriculture',
                climate: 'Mediterranean',
                crops: ['almonds', 'grapes', 'tomatoes', 'lettuce'],
                challenges: ['Water scarcity', 'Drought', 'High labor costs'],
                advantages: ['Year-round growing', 'Export markets', 'Innovation hub']
            }
        ]
    };
}

destroy() {
    this.isInitialized = false;
}


    getLocationData() {
        return {
            bangladesh: [
                {
                    id: 'dhaka',
                    name: 'Dhaka',
                    country: 'Bangladesh',
                    coordinates: [90.4125, 23.8103],
                    type: 'urban-rooftop',
                    climate: 'Tropical monsoon',
                    crops: ['lettuce', 'tomatoes', 'herbs', 'spinach'],
                    challenges: ['Urban pollution', 'Limited space', 'Water quality'],
                    advantages: ['Year-round growing', 'Direct market access', 'Reduced transport costs']
                },
                {
                    id: 'chittagong',
                    name: 'Chittagong',
                    country: 'Bangladesh',
                    coordinates: [91.8311, 22.3569],
                    type: 'coastal-agriculture',
                    climate: 'Tropical monsoon',
                    crops: ['rice', 'vegetables', 'fruits'],
                    challenges: ['Salt water intrusion', 'Cyclones', 'Flooding'],
                    advantages: ['Fertile delta soil', 'High rainfall', 'Multiple growing seasons']
                }
            ],
            usa: [
                {
                    id: 'iowa',
                    name: 'Iowa',
                    country: 'United States',
                    coordinates: [-93.6091, 42.0308],
                    type: 'traditional-farming',
                    climate: 'Continental',
                    crops: ['corn', 'soybeans', 'oats'],
                    challenges: ['Extreme weather', 'Soil erosion', 'Market volatility'],
                    advantages: ['Rich soil', 'Advanced technology', 'Strong infrastructure']
                },
                {
                    id: 'california',
                    name: 'California Central Valley',
                    country: 'United States',
                    coordinates: [-121.3017, 37.6017],
                    type: 'sustainable-agriculture',
                    climate: 'Mediterranean',
                    crops: ['almonds', 'grapes', 'tomatoes', 'lettuce'],
                    challenges: ['Water scarcity', 'Drought', 'High labor costs'],
                    advantages: ['Year-round growing', 'Export markets', 'Innovation hub']
                }
            ]
        };
    }

    destroy() {
        this.isInitialized = false;
    }
}

if (typeof window !== 'undefined') {
    window.GlobeRenderer = GlobeRenderer;
}
