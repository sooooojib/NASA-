/**
 * NASA Farm Navigator - Core Game Manager
 * Handles main game logic, field management, and integration between modules
 */

class FarmManager {
    
    constructor() {
    this.isInitialized = false;
    this.currentMode = 'view';
    this.selectedField = null;
    this.isPaused = false;
    this.farmType = null;
    this.location = null;
    
    // Auto-simulation properties
    this.autoSimulationEnabled = false;
    this.autoSimulationInterval = null;
    this.simulationSpeed = 1000;
    
    // Game state
    // Game state
this.gameState = {
    currentDay: 1,
    startDate: new Date(), // Starting date
    currentSeason: 'Spring',
    gameScore: 0,
    totalYield: 0,
    waterUsage: 0,
    revenue: 0,
    expenses: 0,
    learningPoints: 0,
    sustainabilityScore: 75,
    harvestHistory: [],
    decisions: []
};

    
    // Traditional farming fields with HECTARES
    // Traditional farming fields with HECTARES
this.fields = {
    1: { crop: null, moisture: 50, health: 50, growthStage: 0, daysPlanted: 0, area: 2.5 },
    2: { crop: null, moisture: 45, health: 45, growthStage: 0, daysPlanted: 0, area: 2.0 },
    3: { crop: null, moisture: 60, health: 60, growthStage: 0, daysPlanted: 0, area: 3.0 },
    4: { crop: null, moisture: 40, health: 40, growthStage: 0, daysPlanted: 0, area: 2.5 }
};

// Rooftop fields (much smaller - in square meters converted to hectares)
this.rooftopFields = {
    r1: { crop: null, water: 80, nutrients: 75, growthStage: 0, daysPlanted: 0, area: 0.025 }, // 250 m²
    r2: { crop: null, water: 75, nutrients: 80, growthStage: 0, daysPlanted: 0, area: 0.025 }, // 250 m²
    r3: { crop: null, water: 70, nutrients: 70, growthStage: 0, daysPlanted: 0, area: 0.020 }, // 200 m²
    r4: { crop: null, water: 85, nutrients: 85, growthStage: 0, daysPlanted: 0, area: 0.020 }  // 200 m²
};

// Greenhouse fields (medium size)
this.greenhouseFields = {
    g1: { crop: null, moisture: 70, health: 80, growthStage: 0, daysPlanted: 0, area: 0.5 },
    g2: { crop: null, moisture: 75, health: 75, growthStage: 0, daysPlanted: 0, area: 0.5 },
    g3: { crop: null, moisture: 65, health: 85, growthStage: 0, daysPlanted: 0, area: 0.4 },
    g4: { crop: null, moisture: 80, health: 70, growthStage: 0, daysPlanted: 0, area: 0.4 }
};

    
    // Traditional crops (yield per hectare)
    this.traditionalCrops = {
        corn: {
            name: 'Corn',
            emoji: '🌽',
            growthDays: 120,
            waterReq: 'High',
            optimalMoisture: [25, 35],
            yieldPotential: 180, // bushels per hectare
            marketPrice: 5.50,
            sustainabilityScore: 7,
            stages: ['🌱', '🌿', '🌽', '🌽']
        },
        soybeans: {
            name: 'Soybeans',
            emoji: '🫘',
            growthDays: 100,
            waterReq: 'Medium',
            optimalMoisture: [20, 30],
            yieldPotential: 50,
            marketPrice: 13.50,
            sustainabilityScore: 9,
            stages: ['🌱', '🌿', '🫘', '🫘']
        },
        wheat: {
            name: 'Wheat',
            emoji: '🌾',
            growthDays: 220,
            waterReq: 'Medium',
            optimalMoisture: [18, 28],
            yieldPotential: 60,
            marketPrice: 7.50,
            sustainabilityScore: 8,
            stages: ['🌱', '🌿', '🌾', '🌾']
        },
        oats: {
            name: 'Oats',
            emoji: '🌾',
            growthDays: 100,
            waterReq: 'Low',
            optimalMoisture: [15, 25],
            yieldPotential: 80,
            marketPrice: 4.50,
            sustainabilityScore: 9,
            stages: ['🌱', '🌿', '🌾', '🌾']
        }
    };
    // Add this method after the constructor    
    console.log('FarmManager initialized with crops:', Object.keys(this.traditionalCrops));
}
// Add after the constructor

getDayOfWeek() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const daysSinceStart = this.gameState.currentDay - 1;
    const startDayIndex = this.gameState.startDate.getDay();
    const currentDayIndex = (startDayIndex + daysSinceStart) % 7;
    return days[currentDayIndex];
}

getDayOfWeekShort() {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const daysSinceStart = this.gameState.currentDay - 1;
    const startDayIndex = this.gameState.startDate.getDay();
    const currentDayIndex = (startDayIndex + daysSinceStart) % 7;
    return days[currentDayIndex];
}

expandField(fieldId, additionalHectares) {
    const field = this.fields[fieldId];
    if (!field) return;
    
    const expansionCost = additionalHectares * 5000; // $5000 per hectare
    
    if (confirm(`💰 Expand Field ${fieldId} by ${additionalHectares} hectares?\n\nCost: $${expansionCost.toFixed(2)}\n\nContinue?`)) {
        field.area += additionalHectares;
        this.gameState.expenses += expansionCost;
        
        this.updateFieldDisplay(fieldId);
        this.updateGameDisplay();
        
        this.showNotification(`📐 Field ${fieldId} expanded to ${field.area.toFixed(1)} hectares!`, 'success');
    }
}

    initializeGame() {
        if (this.isInitialized) return;
        console.log('🎮 Farm Manager - Initializing game');
        this.updateGameDisplay();
        this.updateAllFieldDisplays();
        this.startGameLoop();
        this.isInitialized = true;
        console.log('✅ Farm Manager - Game initialized');
    }
    
    setupFarm(farmType, location) {
        this.farmType = farmType;
        this.location = location;
        console.log(`🚜 Setting up ${farmType} farm in ${location}`);
        
        if (farmType === 'rooftop') {
            if (window.rooftopFarming) {
                window.rooftopFarming.activateRooftopMode();
            }
        } else {
            this.setupTraditionalFarm();
        }
        
        this.adjustForLocation(location);
        this.updateLearningContent();
    }
    
    setupTraditionalFarm() {
        const traditionalFarm = document.getElementById('traditionalFarm');
        const rooftopFarm = document.getElementById('rooftopFarm');
        if (traditionalFarm) traditionalFarm.classList.remove('hidden');
        if (rooftopFarm) rooftopFarm.classList.add('hidden');
        
        console.log('Traditional farm setup complete');
    }
    
    adjustForLocation(location) {
        const locationData = this.getLocationData(location);
        Object.keys(this.fields).forEach(fieldId => {
            const field = this.fields[fieldId];
            if (locationData.avgRainfall < 20) field.moisture = Math.max(20, field.moisture - 15);
            else if (locationData.avgRainfall > 40) field.moisture = Math.min(80, field.moisture + 15);
        });
        this.updateAllFieldDisplays();
    }
    
    getLocationData(location) {
        const locationData = {
            dhaka: { avgRainfall: 45, avgTemp: 26 },
            chittagong: { avgRainfall: 55, avgTemp: 25 },
            iowa: { avgRainfall: 36, avgTemp: 18 },
            california: { avgRainfall: 12, avgTemp: 22 }
        };
        return locationData[location] || { avgRainfall: 30, avgTemp: 20 };
    }
    
    setMode(mode) {
        this.currentMode = mode;
        console.log(`🎯 Farm mode set to: ${mode}`);
        
        const modeNames = {
            plant: 'Planting Mode',
            water: 'Watering Mode',
            fertilize: 'Fertilizing Mode',
            harvest: 'Harvesting Mode',
            destroy: 'Destroy Crop Mode',
            view: 'View Mode'
        };
        this.showNotification(`${modeNames[mode]} activated! Click on a field to perform action.`, 'info');
    }
    handleFieldInteraction(fieldId) {
    console.log('🖱️ Field clicked:', fieldId, 'Mode:', this.currentMode);
    
    if (this.farmType === 'rooftop' && window.rooftopFarming) {
        window.rooftopFarming.handleFieldClick(fieldId);
        return;
    }
    
    // CRITICAL FIX: Update selected field BEFORE any action
    this.selectedField = fieldId;
    const field = this.fields[fieldId];
    
    if (!field) {
        console.warn(`Field ${fieldId} not found`);
        return;
    }
    
    console.log(`Selected field ${fieldId} data:`, field);
    
    // Update visual selection
    document.querySelectorAll('.field-plot').forEach(f => f.classList.remove('selected'));
    const fieldElement = document.querySelector(`[data-field="${fieldId}"]`);
    if (fieldElement) {
        fieldElement.classList.add('selected');
    }
    
    // ALWAYS show field details first (this updates the Learning Hub)
    this.showFieldDetails(fieldId);
    
    // Then handle action based on mode
    switch (this.currentMode) {
        case 'plant':
            this.handlePlanting(fieldId);
            break;
        case 'water':
            this.handleWatering(fieldId);
            break;
        case 'fertilize':
            this.handleFertilizing(fieldId);
            break;
        case 'harvest':
            this.handleHarvesting(fieldId);
            break;
        case 'destroy':
            this.handleDestroyCrop(fieldId);
            break;
        default:
            // View mode - details already shown above
            break;
    }
}

// Add after the constructor

expandField(fieldId, additionalHectares) {
    const field = this.fields[fieldId];
    if (!field) return;
    
    const expansionCost = additionalHectares * 5000; // $5000 per hectare
    
    if (confirm(`💰 Expand Field ${fieldId} by ${additionalHectares} hectares?\n\nCost: $${expansionCost.toFixed(2)}\n\nContinue?`)) {
        field.area += additionalHectares;
        this.gameState.expenses += expansionCost;
        
        this.updateFieldDisplay(fieldId);
        this.updateGameDisplay();
        
        this.showNotification(`📐 Field ${fieldId} expanded to ${field.area.toFixed(1)} hectares!`, 'success');
    }
}

    
    handleDestroyCrop(fieldId) {
        const field = this.fields[fieldId];
        
        if (!field.crop) {
            this.showNotification('No crop to destroy!', 'warning');
            return;
        }
        
        const crop = this.traditionalCrops[field.crop];
        
        // Calculate losses
        const potentialYield = crop.yieldPotential * (field.health / 100);
        const potentialRevenue = potentialYield * crop.marketPrice;
        const seedCost = 50;
        const waterCost = field.daysPlanted * 5;
        const fertilizerCost = field.daysPlanted * 2;
        const totalLoss = seedCost + waterCost + fertilizerCost + potentialRevenue;
        
        // Show confirmation
        const confirmed = confirm(
            `⚠️ DESTROY ${crop.name}?\n\n` +
            `📉 Financial Loss Breakdown:\n` +
            `• Seed cost: $${seedCost.toFixed(2)}\n` +
            `• Water invested: $${waterCost.toFixed(2)}\n` +
            `• Fertilizer: $${fertilizerCost.toFixed(2)}\n` +
            `• Lost potential revenue: $${potentialRevenue.toFixed(2)}\n\n` +
            `💸 TOTAL LOSS: $${totalLoss.toFixed(2)}\n\n` +
            `⚠️ Sustainability score will decrease by 5%\n\n` +
            `Continue with destruction?`
        );
        
        if (confirmed) {
            // Destroy the crop
            field.crop = null;
            field.daysPlanted = 0;
            field.growthStage = 0;
            field.health = 50;
            
            // Apply financial loss
            this.gameState.expenses += totalLoss;
            
            // Penalty to sustainability
            this.gameState.sustainabilityScore = Math.max(0, this.gameState.sustainabilityScore - 5);
            
            // Update displays
            this.updateFieldDisplay(fieldId);
            this.updateGameDisplay();
            
            this.showNotification(`🗑️ Crop destroyed. Total loss: $${totalLoss.toFixed(2)}`, 'error');
            
            console.log('Crop destroyed:', { fieldId, loss: totalLoss });
        }
    }
    
    handlePlanting(fieldId) {
        const field = this.fields[fieldId];
        
        if (field.crop) {
            this.showNotification('⚠️ This field already has a crop growing!', 'warning');
            return;
        }
        
        console.log('Opening crop selection for field:', fieldId);
        this.showCropSelection();
    }
    
    showCropSelection() {
        const panel = document.getElementById('cropSelectionPanel');
        if (!panel) {
            console.error('Crop selection panel not found!');
            return;
        }
        
        panel.classList.remove('hidden');
        this.updateCropSelection();
        console.log('Crop selection panel opened');
    }
    
    updateCropSelection() {
        const cropOptions = document.getElementById('cropOptions');
        if (!cropOptions) {
            console.error('Crop options container not found!');
            return;
        }
        
        cropOptions.innerHTML = '';
        
        const availableCrops = this.getAvailableCrops();
        console.log('Available crops for location:', availableCrops);
        
        availableCrops.forEach(cropKey => {
            const crop = this.traditionalCrops[cropKey];
            if (!crop) {
                console.warn('Crop not found:', cropKey);
                return;
            }
            
            const cropElement = document.createElement('div');
            cropElement.className = 'crop-option';
            cropElement.onclick = () => {
                console.log('Crop clicked:', cropKey);
                this.selectCrop(cropKey);
            };
            
            cropElement.innerHTML = `
                <div class="crop-emoji">${crop.emoji}</div>
                <div class="crop-name">${crop.name}</div>
                <div class="crop-details">
                    <small>Growth: ${crop.growthDays} days</small><br>
                    <small>Water: ${crop.waterReq}</small><br>
                    <small>Yield: ${crop.yieldPotential} bu</small><br>
                    <small>$${crop.marketPrice}/bu</small>
                </div>
            `;
            
            cropOptions.appendChild(cropElement);
        });
        
        console.log('Crop options displayed:', availableCrops.length);
    }
    
    getAvailableCrops() {
        const locationCrops = {
            dhaka: ['wheat', 'oats'],
            chittagong: ['wheat', 'oats'],
            iowa: ['corn', 'soybeans', 'oats'],
            california: ['wheat', 'oats']
        };
        
        const crops = locationCrops[this.location] || ['corn', 'soybeans', 'wheat', 'oats'];
        console.log('Getting crops for location:', this.location, '→', crops);
        return crops;
    }
    
    selectCrop(cropKey) {
        console.log('🌱 Selecting crop:', cropKey, 'for field:', this.selectedField);
        
        if (!this.selectedField) {
            alert('Please select a field first!');
            return;
        }
        
        const field = this.fields[this.selectedField];
        const crop = this.traditionalCrops[cropKey];
        
        if (!field || !crop) {
            console.error('Field or crop not found!', { field, crop });
            return;
        }
        
        // Plant the crop
        field.crop = cropKey;
        field.daysPlanted = 0;
        field.growthStage = 0;
        
        // Update game state
        this.gameState.expenses += 50;
        this.addScore(10);
        this.addLearningPoints(5);
        
        // Update displays
        this.hideCropSelection();
        this.updateFieldDisplay(this.selectedField);
        this.updateGameDisplay();
        
        // Show success message
        this.showNotification(`🌱 ${crop.name} planted successfully in Field ${this.selectedField}!`, 'success');
        
        console.log('✅ Crop planted:', field);
        
        // Clear selection after a moment
        setTimeout(() => {
            this.selectedField = null;
            document.querySelectorAll('.field-plot').forEach(f => f.classList.remove('selected'));
        }, 2000);
    }
    
    hideCropSelection() {
        const panel = document.getElementById('cropSelectionPanel');
        if (panel) panel.classList.add('hidden');
    }
    
    handleWatering(fieldId) {
        const field = this.fields[fieldId];
        
        field.moisture = Math.min(100, field.moisture + 20);
        this.gameState.waterUsage += 100;
        this.gameState.expenses += 5;
        
        this.updateFieldDisplay(fieldId);
        this.updateGameDisplay();
        
        this.showNotification(`💧 Field ${fieldId} watered! Moisture: ${Math.round(field.moisture)}%`, 'success');
    }
    
    handleFertilizing(fieldId) {
        const field = this.fields[fieldId];
        
        if (!field.crop) {
            this.showNotification('No crop to fertilize!', 'warning');
            return;
        }
        
        field.health = Math.min(100, field.health + 15);
        this.gameState.expenses += 10;
        
        this.updateFieldDisplay(fieldId);
        this.updateGameDisplay();
        
        this.showNotification(`🌿 Field ${fieldId} fertilized! Health: ${Math.round(field.health)}%`, 'success');
    }
    
    handleHarvesting(fieldId) {
        const field = this.fields[fieldId];
        
        if (!field.crop) {
            this.showNotification('No crop to harvest!', 'warning');
            return;
        }
        
        const crop = this.traditionalCrops[field.crop];
        
        if (field.daysPlanted < crop.growthDays) {
            const remaining = crop.growthDays - field.daysPlanted;
            this.showNotification(`Crop not ready! ${remaining} days remaining.`, 'warning');
            return;
        }
        
        this.harvestField(fieldId);
    }
    
    harvestField(fieldId) {
    const field = this.fields[fieldId];
    const crop = this.traditionalCrops[field.crop];
    
    // Calculate yield based on AREA IN HECTARES
    const yieldMultiplier = field.health / 100;
    const yieldPerHectare = crop.yieldPotential * yieldMultiplier;
    const actualYield = yieldPerHectare * field.area; // Total yield = per hectare × area
    const revenue = actualYield * crop.marketPrice;
    
    // Update game state
    this.gameState.totalYield += actualYield;
    this.gameState.revenue += revenue;
    this.addScore(Math.round(revenue / 10));
    this.addLearningPoints(10);
    
    // Reset field
    field.crop = null;
    field.daysPlanted = 0;
    field.growthStage = 0;
    field.moisture = Math.max(30, field.moisture - 20);
    
    this.updateFieldDisplay(fieldId);
    this.updateGameDisplay();
    
    this.showNotification(
        `🎉 Harvested ${actualYield.toFixed(1)} bu from ${field.area.toFixed(1)} hectares! Revenue: $${revenue.toFixed(2)}`, 
        'success'
    );
}

   

showFieldDetails(fieldId) {
    console.log(`📊 Field ${fieldId} clicked - showing educational content`);
    
    // Instead of showing field details, show educational content
    if (window.educationManager && window.educationManager.farmingMethod) {
        window.educationManager.displayLessonMenu();
    } else {
        const learningContent = document.getElementById('learningContent');
        if (learningContent) {
            learningContent.innerHTML = `
                <div class="learning-topic active">
                    <h3>🛰️ Understanding NASA Data</h3>
                    <p>Learn how satellite data helps farmers make better decisions for sustainable agriculture.</p>
                    <div class="topic-points">
                        <div class="point">
                            <span class="point-icon">📡</span>
                            <span>SMAP measures soil moisture from space</span>
                        </div>
                        <div class="point">
                            <span class="point-icon">🌿</span>
                            <span>MODIS tracks vegetation health globally</span>
                        </div>
                        <div class="point">
                            <span class="point-icon">☔</span>
                            <span>GPM monitors precipitation patterns</span>
                        </div>
                    </div>
                    <button class="btn btn--primary" onclick="educationManager.displayLessonMenu()">
                        📚 View All Lessons
                    </button>
                </div>
            `;
        }
    }
}





updateFieldDisplay(fieldId) {
    const field = this.fields[fieldId];
    const cropElement = document.getElementById(`crop${fieldId}`);
    const moistureElement = document.getElementById(`moisture${fieldId}`);
    const healthElement = document.getElementById(`health${fieldId}`);
    const fieldElement = document.querySelector(`[data-field="${fieldId}"]`);
    const areaElement = document.getElementById(`area${fieldId}`);
    
    if (!field) return;
    
    // Update area display
    if (areaElement) {
        areaElement.textContent = field.area.toFixed(2) + ' ha';
    }
    
    // Update crop display
    if (cropElement) {
        if (field.crop) {
            const crop = this.traditionalCrops[field.crop];
            const progress = field.daysPlanted / crop.growthDays;
            const stageIndex = Math.min(3, Math.floor(progress * 4));
            const stage = crop.stages[stageIndex];
            
            cropElement.innerHTML = `${stage} ${crop.name}`;
            
            // Update detailed stats when crop exists
            const waterNeedEl = document.getElementById(`waterNeed${fieldId}`);
            const plantedAreaEl = document.getElementById(`plantedArea${fieldId}`);
            const yieldPerHaEl = document.getElementById(`yieldPerHa${fieldId}`);
            const totalExpectedEl = document.getElementById(`totalExpected${fieldId}`);
            const marketPriceEl = document.getElementById(`marketPrice${fieldId}`);
            const estRevenueEl = document.getElementById(`estRevenue${fieldId}`);
            
            if (waterNeedEl) waterNeedEl.textContent = crop.waterReq;
            if (plantedAreaEl) plantedAreaEl.textContent = field.area.toFixed(2) + ' ha';
            
            const yieldPerHa = Math.round(crop.yieldPotential * (field.health / 100));
            if (yieldPerHaEl) yieldPerHaEl.textContent = yieldPerHa + ' bu/ha';
            
            const totalExpected = (yieldPerHa * field.area).toFixed(1);
            if (totalExpectedEl) totalExpectedEl.textContent = totalExpected + ' bu';
            
            if (marketPriceEl) marketPriceEl.textContent = '$' + crop.marketPrice + '/bu';
            
            const estRevenue = (totalExpected * crop.marketPrice).toFixed(2);
            if (estRevenueEl) estRevenueEl.textContent = '$' + estRevenue;
            
            if (fieldElement && field.daysPlanted >= crop.growthDays) {
                fieldElement.classList.add('harvest-ready');
            }
        } else {
            cropElement.innerHTML = 'Empty Field';
            
            // Clear detailed stats
            const statsIds = ['waterNeed', 'plantedArea', 'yieldPerHa', 'totalExpected', 'marketPrice', 'estRevenue'];
            statsIds.forEach(id => {
                const el = document.getElementById(`${id}${fieldId}`);
                if (el) el.textContent = id === 'estRevenue' ? '$0' : '-';
            });
            
            if (fieldElement) fieldElement.classList.remove('harvest-ready');
        }
    }
    
    // Update moisture and health
    if (moistureElement) moistureElement.textContent = `💧 ${Math.round(field.moisture)}%`;
    
    if (healthElement) {
        if (field.crop) {
            healthElement.textContent = `❤️ ${Math.round(field.health)}%`;
            healthElement.style.display = '';
        } else {
            healthElement.textContent = '';
            healthElement.style.display = 'none';
        }
    }
    
    // Update field styling
    if (fieldElement) {
        fieldElement.classList.remove('needs-water', 'optimal');
        
        if (field.crop) fieldElement.classList.add('has-crop');
        else fieldElement.classList.remove('has-crop');
        
        if (field.moisture < 30) fieldElement.classList.add('needs-water');
        else if (field.moisture > 60 && field.health > 70) fieldElement.classList.add('optimal');
    }
}

    
    updateAllFieldDisplays() {
        Object.keys(this.fields).forEach(fieldId => {
            this.updateFieldDisplay(fieldId);
        });
    }
    
    updateGameDisplay() {
    // Update header with day of week
    const dayElement = document.getElementById('currentDay');
    const seasonElement = document.getElementById('currentSeason');
    const scoreElement = document.getElementById('gameScore');
    
    if (dayElement) {
        const dayOfWeek = this.getDayOfWeekShort();
        dayElement.innerHTML = `${this.gameState.currentDay}<br><small style="font-size: 0.7rem; opacity: 0.8;">${dayOfWeek}</small>`;
    }
    if (seasonElement) seasonElement.textContent = this.gameState.currentSeason;
    if (scoreElement) scoreElement.textContent = this.gameState.gameScore;
    
    // Update footer
    const yieldElement = document.getElementById('totalYield');
    const waterElement = document.getElementById('waterUsage');
    const efficiencyElement = document.getElementById('efficiency');
    const co2Element = document.getElementById('co2Saved');
    
    if (yieldElement) yieldElement.textContent = `${this.gameState.totalYield.toFixed(1)} bu`;
    if (waterElement) waterElement.textContent = `${(this.gameState.waterUsage / 1000).toFixed(1)}K L`;
    
    const efficiency = this.gameState.totalYield > 0 ?
        (this.gameState.totalYield / (this.gameState.waterUsage / 1000) * 100).toFixed(0) : 0;
    if (efficiencyElement) efficiencyElement.textContent = `${efficiency}%`;
    
    const co2 = this.gameState.totalYield * 0.3;
    if (co2Element) co2Element.textContent = `${co2.toFixed(1)} kg`;
    
    // Update sustainability
    const sustainabilityScore = document.getElementById('sustainabilityScore');
    const sustainabilityFill = document.getElementById('sustainabilityFill');
    if (sustainabilityScore) sustainabilityScore.textContent = `${this.gameState.sustainabilityScore}%`;
    if (sustainabilityFill) sustainabilityFill.style.width = `${this.gameState.sustainabilityScore}%`;
}

    
    addScore(points) {
        this.gameState.gameScore += points;
        this.updateGameDisplay();
    }
    
    addLearningPoints(points) {
    this.gameState.learningPoints = (this.gameState.learningPoints || 0) + points;
    console.log(`📚 Earned ${points} learning points! Total: ${this.gameState.learningPoints}`);
    
    // Update progress bar
    const totalPoints = this.gameState.learningPoints;
    const level = Math.floor(totalPoints / 45) + 1;
    const progressPercent = ((totalPoints % 45) / 45 * 100);
    
    const progressFill = document.getElementById('learningProgress');
    const levelText = document.getElementById('learningLevel');
    
    if (progressFill) progressFill.style.width = progressPercent + '%';
    if (levelText) levelText.textContent = `Level ${level}`;
    
    this.showNotification(`📚 +${points} Learning Points! (Total: ${totalPoints})`, 'success');
}

    

    advanceDay() {
    this.gameState.currentDay++;
    
    // Update season
    const dayOfYear = this.gameState.currentDay % 365;
    if (dayOfYear < 90) this.gameState.currentSeason = 'Spring';
    else if (dayOfYear < 180) this.gameState.currentSeason = 'Summer';
    else if (dayOfYear < 270) this.gameState.currentSeason = 'Fall';
    else this.gameState.currentSeason = 'Winter';
    
    // Process fields
    Object.keys(this.fields).forEach(fieldId => {
        const field = this.fields[fieldId];
        if (field.crop) field.daysPlanted++;
        field.moisture = Math.max(0, field.moisture - (2 + Math.random() * 3));
    });
    
    this.updateAllFieldDisplays();
    this.updateGameDisplay();
    
    if (!this.autoSimulationEnabled) {
        const dayOfWeek = this.getDayOfWeek();
        this.showNotification(`📅 Day ${this.gameState.currentDay} (${dayOfWeek}) - ${this.gameState.currentSeason}`, 'info');
    }
}

    
    togglePause() {
        this.isPaused = !this.isPaused;
        return this.isPaused;
    }
    
    startGameLoop() {
        setInterval(() => {
            if (!this.isPaused) {
                this.updateGameDisplay();
            }
        }, 5000);
    }
    
    enableAutoSimulation() {
        if (this.autoSimulationEnabled) return;
        
        this.autoSimulationEnabled = true;
        console.log('🤖 Auto-simulation enabled');
        
        this.autoSimulationInterval = setInterval(() => {
            if (!this.isPaused) {
                this.advanceDay();
            }
        }, this.simulationSpeed);
        
        this.showNotification('🤖 Auto-simulation enabled - advancing every 3 seconds', 'info');
    }
    
    disableAutoSimulation() {
        if (!this.autoSimulationEnabled) return;
        
        this.autoSimulationEnabled = false;
        
        if (this.autoSimulationInterval) {
            clearInterval(this.autoSimulationInterval);
            this.autoSimulationInterval = null;
        }
        
        console.log('🤖 Auto-simulation disabled');
        this.showNotification('Manual control restored', 'info');
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 10000;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    updateLearningContent() {
        // Placeholder for learning content updates
    }
    
    generateReport() {
        // Placeholder for report generation
    }
    
    addHarvest(harvestData) {
        this.gameState.harvestHistory.push(harvestData);
    }
}

// Export
if (typeof window !== 'undefined') {
    window.FarmManager = FarmManager;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = FarmManager;
}
