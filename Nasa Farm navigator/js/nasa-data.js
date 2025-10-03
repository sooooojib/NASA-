/**
 * NASA Farm Navigator - NASA Data Integration
 * Handles real-time NASA satellite data visualization with ACCURATE farm data
 */

class NASADataManager {
    constructor() {
        this.charts = {};
        this.isInitialized = false;
        this.updateInterval = null;
        this.dataHistory = {
            soilMoisture: [],
            temperature: [],
            ndvi: [],
            vegetationHealth: {
                chlorophyll: [],
                canopyCover: [],
                biomass: [],
                waterStress: [],
                growthRate: []
            },
            precipitation: []
        };
    }

    initialize() {
        if (this.isInitialized) return;
        
        console.log('🛰️ Initializing NASA Data Manager...');
        
        if (typeof Chart === 'undefined') {
            console.error('❌ Chart.js not loaded');
            setTimeout(() => this.initialize(), 500);
            return;
        }
        
        // Initialize all charts with real farm data
        this.initializeSoilMoistureChart();
        this.initializeTemperatureChart();
        this.initializeNDVIChart();
        this.initializeVegetationHealthChart();
        this.initializePrecipitationChart();
        
        // Start data updates every 5 seconds
        this.startDataUpdates();
        
        this.isInitialized = true;
        console.log('✅ NASA Data Manager initialized with live farm data');
    }

    getCurrentFarmData() {
        if (!window.farmManager || !window.farmManager.fields) {
            return null;
        }
        
        const fields = window.farmManager.fields;
        const fieldsWithCrops = Object.values(fields).filter(f => f.crop);
        
        if (fieldsWithCrops.length === 0) {
            return {
                avgMoisture: Object.values(fields).reduce((sum, f) => sum + f.moisture, 0) / Object.values(fields).length,
                avgHealth: 50,
                temperature: 20 + Math.random() * 10,
                hasCrops: false
            };
        }
        
        return {
            avgMoisture: fieldsWithCrops.reduce((sum, f) => sum + f.moisture, 0) / fieldsWithCrops.length,
            avgHealth: fieldsWithCrops.reduce((sum, f) => sum + f.health, 0) / fieldsWithCrops.length,
            temperature: 20 + Math.random() * 10,
            cropCount: fieldsWithCrops.length,
            hasCrops: true
        };
    }

    initializeSoilMoistureChart() {
        const canvas = document.getElementById('soilMoistureChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Get initial farm data
        const farmData = this.getCurrentFarmData();
        const initialMoisture = farmData ? farmData.avgMoisture : 50;
        
        // Initialize with last 7 days
        const initialData = Array(7).fill(0).map((_, i) => 
            Math.max(20, Math.min(80, initialMoisture + (Math.random() - 0.5) * 10))
        );
        
        this.charts.soilMoisture = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.getLastNDays(7),
                datasets: [{
                    label: 'Soil Moisture (%)',
                    data: initialData,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: { size: 12, weight: 'bold' }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => `Moisture: ${context.parsed.y.toFixed(1)}%`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: (value) => value + '%',
                            font: { size: 11 }
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        }
                    },
                    x: {
                        ticks: {
                            font: { size: 10 }
                        }
                    }
                }
            }
        });
        
        console.log('✅ Soil moisture chart created with farm data');
    }

    initializeTemperatureChart() {
        const canvas = document.getElementById('temperatureChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Get location-based temperature
        const location = window.selectedLocation || 'iowa';
        const baseTemp = this.getLocationTemperature(location);
        
        const weekData = Array(7).fill(0).map(() => 
            Math.max(15, Math.min(35, baseTemp + (Math.random() - 0.5) * 6))
        );
        
        this.charts.temperature = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Temperature (°C)',
                    data: weekData,
                    backgroundColor: 'rgba(239, 68, 68, 0.6)',
                    borderColor: '#ef4444',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: { size: 12, weight: 'bold' }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => `Temp: ${context.parsed.y.toFixed(1)}°C`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 40,
                        ticks: {
                            callback: (value) => value + '°C',
                            font: { size: 11 }
                        }
                    }
                }
            }
        });
        
        console.log('✅ Temperature chart created');
    }


   initializeNDVIChart() {
    const canvas = document.getElementById('ndviChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    const farmData = this.getCurrentFarmData();
    const currentNDVI = farmData && farmData.hasCrops ? 
        (farmData.avgHealth / 100) * 0.8 : 0.3;
    
    // Initialize with 4 data points
    const weekData = Array(4).fill(0).map((_, i) => 
        Math.max(0.2, Math.min(0.85, currentNDVI - ((3 - i) * 0.05) + Math.random() * 0.1))
    );
    
    // Start with Week 1 labels
    const initialLabels = ['Week 1', 'Week 1', 'Week 1', 'Week 1'];
    
    this.charts.ndvi = new Chart(ctx, {
        type: 'line',
        data: {
            labels: initialLabels,
            datasets: [{
                label: 'NDVI Index',
                data: weekData,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true,
                borderWidth: 3,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: { size: 12, weight: 'bold' }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: (context) => `NDVI: ${context.parsed.y.toFixed(3)}`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 1,
                    ticks: {
                        stepSize: 0.2,
                        font: { size: 11 }
                    }
                },
                x: {
                    ticks: {
                        font: { size: 10 }
                    }
                }
            }
        }
    });
    
    console.log('✅ NDVI chart created');
}


// ADD THIS NEW HELPER METHOD
getCurrentWeek() {
    if (!window.farmManager || !window.farmManager.gameState) {
        return 1;
    }
    const currentDay = window.farmManager.gameState.currentDay || 1;
    return Math.ceil(currentDay / 7);
}


// ADD THESE HELPER METHODS
getCurrentWeek() {
    if (!window.farmManager) return 1;
    const currentDay = window.farmManager.gameState.currentDay;
    return Math.max(1, Math.ceil(currentDay / 7));
}

getWeekLabels() {
    if (!window.farmManager) {
        return ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    }
    
    const currentDay = window.farmManager.gameState.currentDay;
    const startDate = window.farmManager.gameState.startDate || new Date();
    
    const labels = [];
    for (let i = 3; i >= 0; i--) {
        const daysAgo = i * 7;
        const weekStart = new Date(startDate);
        weekStart.setDate(startDate.getDate() + Math.max(0, currentDay - daysAgo - 7));
        
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        
        // Format as "Jan 1-7" or "Week X" if too early
        if (currentDay - daysAgo > 0) {
            const startMonth = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            const endDay = weekEnd.getDate();
            labels.push(`${startMonth.split(' ')[0]} ${startMonth.split(' ')[1]}-${endDay}`);
        } else {
            labels.push(`Week ${Math.max(1, Math.ceil((currentDay - daysAgo) / 7))}`);
        }
    }
    
    return labels;
}

// ADD THIS NEW HELPER METHOD
getCurrentWeek() {
    if (!window.farmManager) return 1;
    const currentDay = window.farmManager.gameState.currentDay;
    return Math.max(1, Math.ceil(currentDay / 7));
}


    initializeVegetationHealthChart() {
        const canvas = document.getElementById('vegetationHealthChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        const farmData = this.getCurrentFarmData();
        const baseHealth = farmData ? farmData.avgHealth : 50;
        
        this.charts.vegetationHealth = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Chlorophyll', 'Canopy Cover', 'Biomass', 'Water Stress', 'Growth Rate'],
                datasets: [{
                    label: 'Current Health',
                    data: [
                        baseHealth,
                        Math.min(100, baseHealth + 10),
                        baseHealth * 0.9,
                        farmData ? farmData.avgMoisture : 50,
                        Math.min(100, baseHealth + 5)
                    ],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    pointBackgroundColor: '#10b981',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#10b981',
                    borderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: { size: 12, weight: 'bold' }
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20,
                            font: { size: 10 }
                        },
                        pointLabels: {
                            font: { size: 11 }
                        }
                    }
                }
            }
        });
        
        console.log('✅ MODIS vegetation health chart created');
    }

    initializePrecipitationChart() {
        const canvas = document.getElementById('precipitationChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        const location = window.selectedLocation || 'iowa';
        const monthlyData = this.getLocationPrecipitation(location);
        
        this.charts.precipitation = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Rainfall (mm)',
                    data: monthlyData,
                    backgroundColor: 'rgba(59, 130, 246, 0.6)',
                    borderColor: '#3b82f6',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: { size: 12, weight: 'bold' }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => `Rainfall: ${context.parsed.y} mm`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: (value) => value + ' mm',
                            font: { size: 11 }
                        }
                    },
                    x: {
                        ticks: {
                            font: { size: 10 }
                        }
                    }
                }
            }
        });
        
        console.log('✅ GPM precipitation chart created');
    }

    getLocationTemperature(location) {
        const temps = {
            dhaka: 28,
            chittagong: 27,
            iowa: 18,
            california: 22
        };
        return temps[location] || 20;
    }

    getLocationPrecipitation(location) {
        const precipitation = {
            dhaka: [20, 30, 55, 125, 250, 310, 350, 330, 280, 180, 65, 25],
            chittagong: [15, 25, 45, 110, 275, 560, 680, 550, 360, 200, 80, 30],
            iowa: [25, 30, 50, 90, 110, 130, 105, 110, 85, 65, 45, 30],
            california: [90, 75, 60, 25, 10, 3, 1, 2, 8, 25, 50, 70]
        };
        return precipitation[location] || precipitation.iowa;
    }

    getLastNDays(n) {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const result = [];
        const today = new Date();
        
        for (let i = n - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            result.push(days[date.getDay()]);
        }
        
        return result;
    }

    startDataUpdates() {
        // Update immediately
        this.updateAllCharts();
        
        // Then update every 5 seconds
        this.updateInterval = setInterval(() => {
            this.updateAllCharts();
        }, 5000);
    }

    updateAllCharts() {
    const farmData = this.getCurrentFarmData();
    if (!farmData) return;

    // Update soil moisture
    if (this.charts.soilMoisture) {
        const data = this.charts.soilMoisture.data.datasets[0].data;
        data.shift();
        data.push(Math.round(farmData.avgMoisture));
        
        // Update labels to current week
        this.charts.soilMoisture.data.labels = this.getLastNDays(7);
        this.charts.soilMoisture.update('none');
    }

    // Update temperature with realistic daily variation
    if (this.charts.temperature) {
        const location = window.selectedLocation || 'iowa';
        const baseTemp = this.getLocationTemperature(location);
        const seasonalVariation = this.getSeasonalVariation();
        
        const newTempData = Array(7).fill(0).map(() => {
            const randomVariation = (Math.random() - 0.5) * 6;
            const temp = baseTemp + seasonalVariation + randomVariation;
            return Math.max(10, Math.min(40, temp));
        });
        
        this.charts.temperature.data.datasets[0].data = newTempData;
        this.charts.temperature.update('active');
        
        const avgTemp = newTempData.reduce((a, b) => a + b, 0) / newTempData.length;
        const avgTempEl = document.getElementById('avgTemp');
        if (avgTempEl) avgTempEl.textContent = avgTemp.toFixed(1) + '°C';
    }

    // Update NDVI based on crop health - WITH WEEK NUMBER UPDATE
    if (this.charts.ndvi) {
        if (farmData.hasCrops) {
            const ndviValue = (farmData.avgHealth / 100) * 0.8;
            const data = this.charts.ndvi.data.datasets[0].data;
            data.shift();
            data.push(Number(ndviValue.toFixed(3)));
            
            // UPDATE WEEK LABELS DYNAMICALLY BASED ON CURRENT DAY
            const currentWeek = this.getCurrentWeek();
            this.charts.ndvi.data.labels = [
                `Week ${Math.max(1, currentWeek - 3)}`,
                `Week ${Math.max(1, currentWeek - 2)}`,
                `Week ${Math.max(1, currentWeek - 1)}`,
                `Week ${currentWeek}`
            ];
            
            this.charts.ndvi.update('active');
            
            const ndviDisplay = document.getElementById('currentNDVI');
            if (ndviDisplay) ndviDisplay.textContent = ndviValue.toFixed(3);
        } else {
            // Even without crops, update week labels
            const currentWeek = this.getCurrentWeek();
            this.charts.ndvi.data.labels = [
                `Week ${Math.max(1, currentWeek - 3)}`,
                `Week ${Math.max(1, currentWeek - 2)}`,
                `Week ${Math.max(1, currentWeek - 1)}`,
                `Week ${currentWeek}`
            ];
            this.charts.ndvi.update('none');
        }
    }

    // Update vegetation health radar
    if (this.charts.vegetationHealth && farmData.hasCrops) {
        this.charts.vegetationHealth.data.datasets[0].data = [
            farmData.avgHealth,
            Math.min(100, farmData.avgHealth + 10),
            farmData.avgHealth * 0.9,
            farmData.avgMoisture,
            Math.min(100, farmData.avgHealth + 5)
        ];
        this.charts.vegetationHealth.update('active');
        
        const healthScore = document.getElementById('vegHealthScore');
        if (healthScore) healthScore.textContent = Math.round(farmData.avgHealth) + '%';
    }

    // Update precipitation
    if (this.charts.precipitation) {
        const currentMonth = Math.floor((window.farmManager?.gameState?.currentDay || 1) / 30) % 12;
        const location = window.selectedLocation || 'iowa';
        const monthlyData = this.getLocationPrecipitation(location);
        
        const dataWithVariation = monthlyData.map((val, idx) => 
            idx === currentMonth ? Math.max(0, val + (Math.random() - 0.5) * 20) : val
        );
        
        this.charts.precipitation.data.datasets[0].data = dataWithVariation;
        this.charts.precipitation.update('active');
    }

    this.updateInsightValues(farmData);
}


// Add this helper method for seasonal variation
getSeasonalVariation() {
    if (!window.farmManager) return 0;
    
    const season = window.farmManager.gameState.currentSeason;
    const seasonalAdjustment = {
        'Spring': 2,
        'Summer': 8,
        'Fall': -2,
        'Winter': -8
    };
    
    return seasonalAdjustment[season] || 0;
}


    updateInsightValues(farmData) {
        // Update current moisture
        const moistureEl = document.getElementById('currentMoisture');
        if (moistureEl) moistureEl.textContent = Math.round(farmData.avgMoisture) + '%';
        
        // Update average temperature
        const tempEl = document.getElementById('avgTemp');
        if (tempEl) tempEl.textContent = farmData.temperature.toFixed(1) + '°C';
        
        // Update current rainfall
        const month = new Date().getMonth();
        const rainfallEl = document.getElementById('currentRainfall');
        if (rainfallEl && this.charts.precipitation) {
            const rainfall = this.charts.precipitation.data.datasets[0].data[month];
            rainfallEl.textContent = Math.round(rainfall) + ' mm';
        }
    }

    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }

        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });

        this.charts = {};
        this.isInitialized = false;
    }
}

// Export
if (typeof window !== 'undefined') {
    window.NASADataManager = NASADataManager;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = NASADataManager;
}
