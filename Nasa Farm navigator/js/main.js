/**
 * NASA Farm Navigator - Main Application Entry Point
 * This file initializes the game and manages screen transitions
 */
// Add comprehensive error handling and logging
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});

console.log('NASA Farm Navigator - Scripts loading...');

class GameApplication {
    constructor() {
        this.currentScreen = 'loading';
        this.gameState = {
            location: null,
            farmType: null,
            isGameStarted: false
        };
        
        this.init();
    }

    async init() {
        console.log('🛰️ NASA Farm Navigator - Initializing...');
        
        // Show loading screen
        await this.showLoadingScreen();
        
        // Initialize all systems
        await this.initializeSystems();
        
        // Show welcome screen
        this.showScreen('welcome');
        
        console.log('✅ NASA Farm Navigator - Ready!');
    }

    async showLoadingScreen() {
        const loadingProgress = document.querySelector('.loading-progress');
        
        // Simulate loading with progress animation
        return new Promise((resolve) => {
            let progress = 0;
            const loadingInterval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(loadingInterval);
                    setTimeout(resolve, 500);
                }
                loadingProgress.style.width = `${progress}%`;
            }, 200);
        });
    }

    async initializeSystems() {
        // Initialize NASA Data Manager
        if (typeof NASADataManager !== 'undefined') {
            window.nasaData = new NASADataManager();
        }
        
        // Initialize Globe Renderer
        if (typeof GlobeRenderer !== 'undefined') {
            window.globeRenderer = new GlobeRenderer();
        }
        
        // Initialize Farm Manager
        if (typeof FarmManager !== 'undefined') {
            window.farmManager = new FarmManager();
        }
        
        // Initialize Rooftop Farming
        if (typeof RooftopFarming !== 'undefined') {
            window.rooftopFarming = new RooftopFarming();
        }
    }

    showScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.add('hidden');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(`${screenName}Screen`);
        if (targetScreen) {
            targetScreen.classList.remove('hidden');
            this.currentScreen = screenName;
        }
        
        // Handle screen-specific initialization
        this.handleScreenTransition(screenName);
    }

    handleScreenTransition(screenName) {
        switch (screenName) {
            case 'globe':
                if (window.globeRenderer) {
                    window.globeRenderer.initializeGlobe();
                }
                break;
            case 'game':
                if (window.farmManager) {
                    window.farmManager.initializeGame();
                }
                if (window.nasaData) {
                    window.nasaData.startDataUpdates();
                }
                break;
        }
    }

    // Public API methods for screen transitions
    startAdventure() {
        this.showScreen('globe');
    }

    selectLocation(location) {
        this.gameState.location = location;
        this.showScreen('farmType');
        
        // Update location info
        const locationBadge = document.getElementById('currentLocationBadge');
        if (locationBadge) {
            const locations = {
                'dhaka': '🇧🇩 Dhaka, Bangladesh',
                'chittagong': '🇧🇩 Chittagong, Bangladesh', 
                'iowa': '🇺🇸 Iowa, USA',
                'california': '🇺🇸 California, USA'
            };
            locationBadge.textContent = locations[location] || '🌍 Unknown Location';
        }
    }

    selectFarmType(farmType) {
        this.gameState.farmType = farmType;
        this.gameState.isGameStarted = true;
        this.showScreen('game');
        
        // Initialize farm based on type
        if (window.farmManager) {
            window.farmManager.setupFarm(farmType, this.gameState.location);
        }
    }
}

// Global functions for HTML onclick events
function startAdventure() {
    console.log('🚀 Starting adventure...');
    showScreen('globeScreen');
    
    // Initialize globe if not already done
    if (window.globeRenderer && !window.globeRenderer.isInitialized) {
        setTimeout(() => {
            window.globeRenderer.initializeGlobe();
        }, 500);
    }
}


function selectLocation(locationId) {
    if (window.gameApp) {
        window.gameApp.selectLocation(locationId);
    }
}

function selectLocationFromList(locationId) {
    selectLocation(locationId);
}


function selectFarmType(farmType) {
    console.log('Selected farm type:', farmType);
    window.selectedFarmType = farmType;
    
    // Start the game
    showScreen('gameScreen');
    
    // Initialize game
    if (window.farmManager) {
        window.farmManager.setupFarm(farmType, window.selectedLocation);
        window.farmManager.initializeGame();
    }
    
    // Initialize NASA charts and Education
    setTimeout(() => {
        // Initialize NASA Data
        if (window.nasaDataManager) {
            window.nasaDataManager.initialize();
        }
        
        // Initialize Education - THIS IS THE KEY FIX
        if (window.educationManager) {
            console.log('🎓 Setting up education for:', farmType);
            window.educationManager.setFarmingMethod(farmType);
            
            // Give extra time for everything to load, then show lessons
            setTimeout(() => {
                console.log('📚 Displaying lessons...');
                window.educationManager.displayLessonMenu();
            }, 1500);
            
            // Auto-refresh suggestions every 20 seconds
            setInterval(() => {
                const learningContent = document.getElementById('learningContent');
                if (learningContent && !learningContent.querySelector('.lesson-viewer')) {
                    window.educationManager.displayContextualLearning();
                }
            }, 20000);
        } else {
            console.error('❌ Education Manager not found!');
        }
    }, 800);
}




function filterLocations(filter) {
    // Update filter button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter location list
    const locations = document.querySelectorAll('.location-item');
    locations.forEach(location => {
        const flag = location.querySelector('.flag').textContent;
        const isBangladesh = flag === '🇧🇩';
        const isUSA = flag === '🇺🇸';
        
        let show = false;
        switch (filter) {
            case 'all':
                show = true;
                break;
            case 'bangladesh':
                show = isBangladesh;
                break;
            case 'usa':
                show = isUSA;
                break;
        }
        
        location.style.display = show ? 'flex' : 'none';
    });
    
    // Update globe highlighting
    if (window.globeRenderer) {
        window.globeRenderer.filterLocations(filter);
    }
}

// Game control functions
function setGameMode(mode) {
    if (window.farmManager) {
        window.farmManager.setMode(mode);
    }
    
    // Update control button states
    document.querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`[data-mode="${mode}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

function handleFieldClick(fieldId) {
    if (window.farmManager) {
        window.farmManager.handleFieldInteraction(fieldId);
    }
}

// function togglePause() {
//     if (window.farmManager) {
//         const isPaused = window.farmManager.togglePause();
//         const pauseBtn = document.getElementById('pauseBtn');
//         if (pauseBtn) {
//             pauseBtn.innerHTML = isPaused ? 
//                 '<span>▶️</span> Resume' : 
//                 '<span>⏸️</span> Pause';
//         }
//     }
// }

// function advanceDay() {
//     if (window.farmManager) {
//         window.farmManager.advanceDay();
//     }
// }

function generateReport() {
    if (window.farmManager) {
        window.farmManager.generateReport();
        showModal('reportModal');
    }
}

function openSettings() {
    console.log('Settings opened');
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

function hideCropSelection() {
    const panel = document.getElementById('cropSelectionPanel');
    if (panel) {
        panel.classList.add('hidden');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 DOM loaded, initializing NASA Farm Navigator...');
    window.gameApp = new GameApplication();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameApplication;
}

function goBackToSelection() {
    if (window.gameApp) {
        window.gameApp.showScreen('globe');
    }
}

function goHome() {
    if (window.gameApp) {
        window.gameApp.showScreen('welcome');
    }
}

function toggleAutoSimulation() {
    const toggle = document.getElementById('autoSimToggle');
    const statusEl = document.getElementById('simStatus');
    
    if (toggle.checked) {
        if (window.farmManager) {
            window.farmManager.enableAutoSimulation();
            
            if (statusEl) {
                statusEl.innerHTML = '<span class="status-text status-active">⚡ Active</span>';
            }
        }
    } else {
        if (window.farmManager) {
            window.farmManager.disableAutoSimulation();
            
            if (statusEl) {
                statusEl.innerHTML = '<span class="status-text">Disabled</span>';
            }
        }
    }
}



function openSettings() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'settingsModal';
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="hideModal('settingsModal')"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>⚙️ Game Settings</h2>
                <button class="modal-close" onclick="hideModal('settingsModal')">✕</button>
            </div>
            <div class="modal-body">
                <div class="settings-section">
                    <h3>Simulation Speed</h3>
                    <label>
                        <input type="range" id="simSpeed" min="1000" max="10000" value="3000" step="500">
                        <span id="speedValue">3.0s per day</span>
                    </label>
                </div>
                
                <div class="settings-section">
                    <h3>Sound Effects</h3>
                    <label class="toggle-switch">
                        <input type="checkbox" checked>
                        <span class="toggle-slider"></span>
                    </label>
                </div>
                
                <div class="settings-section">
                    <h3>Notifications</h3>
                    <label class="toggle-switch">
                        <input type="checkbox" checked>
                        <span class="toggle-slider"></span>
                    </label>
                </div>
                
                <div class="settings-section">
                    <h3>Difficulty</h3>
                    <select id="difficulty">
                        <option value="easy">Easy</option>
                        <option value="normal" selected>Normal</option>
                        <option value="hard">Hard</option>
                    </select>
                </div>
                
                <button class="btn btn--primary" onclick="saveSettings()">Save Settings</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.remove('hidden');
    
    // Update speed display
    document.getElementById('simSpeed').addEventListener('input', (e) => {
        const value = e.target.value;
        document.getElementById('speedValue').textContent = `${(value/1000).toFixed(1)}s per day`;
    });
}

function saveSettings() {
    const speed = document.getElementById('simSpeed').value;
    
    if (window.farmManager) {
        window.farmManager.simulationSpeed = parseInt(speed);
        if (window.farmManager.autoSimulationEnabled) {
            window.farmManager.disableAutoSimulation();
            window.farmManager.enableAutoSimulation();
        }
    }
    
    hideModal('settingsModal');
    alert('✅ Settings saved successfully!');
}


function generateReport() {
    if (!window.farmManager) return;
    
    const fm = window.farmManager;
    const profit = fm.gameState.revenue - fm.gameState.expenses;
    
    // Production Report
    const productionHTML = `
        <div class="report-stats">
            <p><strong>Total Yield:</strong> ${fm.gameState.totalYield.toFixed(1)} bushels</p>
            <p><strong>Revenue:</strong> $${fm.gameState.revenue.toFixed(2)}</p>
            <p><strong>Expenses:</strong> $${fm.gameState.expenses.toFixed(2)}</p>
            <p><strong>Profit:</strong> <span style="color: ${profit >= 0 ? '#10b981' : '#ef4444'}">$${profit.toFixed(2)}</span></p>
            <p><strong>Days Farmed:</strong> ${fm.gameState.currentDay}</p>
        </div>
    `;
    
    // Environmental Report
    const co2Saved = fm.gameState.totalYield * 0.3;
    const environmentalHTML = `
        <div class="report-stats">
            <p><strong>Water Used:</strong> ${(fm.gameState.waterUsage / 1000).toFixed(1)}K liters</p>
            <p><strong>CO₂ Offset:</strong> ${co2Saved.toFixed(1)} kg</p>
            <p><strong>Sustainability:</strong> ${fm.gameState.sustainabilityScore}%</p>
            <p><strong>Efficiency:</strong> ${((fm.gameState.totalYield / Math.max(fm.gameState.currentDay, 1)) * 10).toFixed(1)}%</p>
        </div>
    `;
    
    // Data Usage Report
    const dataHTML = `
        <div class="report-stats">
            <p><strong>SMAP Data Pulls:</strong> ${fm.gameState.currentDay * 3}</p>
            <p><strong>MODIS Scans:</strong> ${fm.gameState.currentDay * 2}</p>
            <p><strong>Weather Updates:</strong> ${fm.gameState.currentDay * 4}</p>
            <p><strong>Accuracy:</strong> 94.5%</p>
        </div>
    `;
    
    // Learning Report
    const learningHTML = `
        <div class="report-stats">
            <p><strong>Learning Points:</strong> ${fm.gameState.learningPoints}</p>
            <p><strong>Level:</strong> ${Math.floor(fm.gameState.learningPoints / 100) + 1}</p>
            <p><strong>Achievements:</strong> ${Math.floor(fm.gameState.learningPoints / 50)}</p>
            <p><strong>Progress:</strong> ${(fm.gameState.learningPoints % 100)}%</p>
        </div>
    `;
    
    // Update modal content
    document.getElementById('productionReport').innerHTML = productionHTML;
    document.getElementById('environmentalReport').innerHTML = environmentalHTML;
    document.getElementById('dataUsageReport').innerHTML = dataHTML;
    document.getElementById('learningReport').innerHTML = learningHTML;
    
    showModal('reportModal');
}


// Add comprehensive error logging
window.addEventListener('error', function(e) {
    console.error('❌ Global error:', e.error);
});

// Check THREE.js loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔍 THREE.js check:', typeof THREE !== 'undefined' ? '✅ Loaded' : '❌ NOT LOADED');
    console.log('🔍 THREE.Scene:', typeof THREE.Scene);
    console.log('🔍 THREE.WebGLRenderer:', typeof THREE.WebGLRenderer);
    console.log('🔍 THREE.OrbitControls:', typeof THREE.OrbitControls);
});


// ==================== NAVIGATION FUNCTIONS ====================

/**
 * Navigation history stack
 */
let navigationHistory = ['welcomeScreen'];

/**
 * Go to home/welcome screen
 */
function goToHome() {
    if (!confirm('🏠 Return to home? Any unsaved progress will be lost.')) {
        return;
    }
    
    // Stop any running simulations
    if (window.farmManager && window.farmManager.autoSimulationEnabled) {
        window.farmManager.disableAutoSimulation();
    }
    
    // Clear navigation history
    navigationHistory = ['welcomeScreen'];
    
    // Show welcome screen
    showScreen('welcomeScreen');
    
    console.log('🏠 Returned to home');
}

/**
 * Go back to previous screen
 */
function goBack() {
    if (navigationHistory.length <= 1) {
        console.warn('Already at first screen');
        return;
    }
    
    // Remove current screen
    navigationHistory.pop();
    
    // Get previous screen
    const previousScreen = navigationHistory[navigationHistory.length - 1];
    
    // Show previous screen without adding to history
    showScreenWithoutHistory(previousScreen);
    
    console.log('← Back to', previousScreen);
}

/**
 * Go back to globe selection
 */
function goBackToGlobe() {
    showScreen('globeScreen');
}

/**
 * Go back to farm type selection
 */
function goBackToFarmType() {
    if (!confirm('⚠️ Return to farm type selection? Current farm progress will be lost.')) {
        return;
    }
    
    // Stop simulations
    if (window.farmManager && window.farmManager.autoSimulationEnabled) {
        window.farmManager.disableAutoSimulation();
    }
    
    showScreen('farmTypeScreen');
}

/**
 * Go back to location selection from game
 */
function goBackToSelection() {
    if (!confirm('⚠️ Return to location selection? Current farm progress will be lost.')) {
        return;
    }
    
    // Stop simulations
    if (window.farmManager && window.farmManager.autoSimulationEnabled) {
        window.farmManager.disableAutoSimulation();
    }
    
    showScreen('globeScreen');
}

/**
 * Show screen and add to history
 */
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    
    // Show selected screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        
        // Add to navigation history
        if (navigationHistory[navigationHistory.length - 1] !== screenId) {
            navigationHistory.push(screenId);
        }
        
        console.log('📄 Showing screen:', screenId);
        console.log('📚 Navigation history:', navigationHistory);
    } else {
        console.error('Screen not found:', screenId);
    }
}

/**
 * Show screen without adding to history (for back navigation)
 */
function showScreenWithoutHistory(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    
    // Show selected screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        console.log('📄 Showing screen:', screenId);
    }
}

/**
 * Keyboard shortcut for navigation
 */
document.addEventListener('keydown', (e) => {
    // Press ESC to go back
    if (e.key === 'Escape') {
        const currentScreen = navigationHistory[navigationHistory.length - 1];
        
        if (currentScreen === 'gameScreen') {
            goBackToSelection();
        } else if (currentScreen !== 'welcomeScreen') {
            goBack();
        }
    }
    
    // Press H to go home
    if (e.key === 'h' || e.key === 'H') {
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            goToHome();
        }
    }
});


// Initialize NASA Data Manager
let nasaDataManager = null;

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 NASA Farm Navigator - Loading...');
    
    // Check if Chart.js is loaded
    if (typeof Chart !== 'undefined') {
        console.log('✅ Chart.js loaded');
    } else {
        console.error('❌ Chart.js not loaded!');
    }
    
    // Hide loading screen after initialization
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        const welcomeScreen = document.getElementById('welcomeScreen');
        
        if (loadingScreen) loadingScreen.classList.add('hidden');
        if (welcomeScreen) welcomeScreen.classList.remove('hidden');
        
        console.log('✅ Application loaded');
    }, 2000);
    
    // Initialize components
    initializeComponents();
});

function initializeComponents() {
    console.log('🚀 Initializing components...');
    
    // Initialize Globe Renderer
    window.globeRenderer = new GlobeRenderer();
    console.log('✅ Globe Renderer initialized');
    
    // Initialize Farm Manager
    window.farmManager = new FarmManager();
    console.log('✅ Farm Manager initialized');
    
    // Initialize NASA Data Manager
    window.nasaDataManager = new NASADataManager();
    console.log('✅ NASA Data Manager initialized');
    
    // Initialize Rooftop Farming
    window.rooftopFarming = new RooftopFarming();
    console.log('✅ Rooftop Farming initialized');
    
    // Initialize Education Manager
    window.educationManager = new EducationManager();
    console.log('✅ Education Manager initialized');
    console.log('Education content loaded:', Object.keys(window.educationManager.educationalContent));
    
    console.log('✅ All components initialized');
}

// Make sure this is called on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 NASA Farm Navigator - Loading...');
    
    if (typeof Chart !== 'undefined') {
        console.log('✅ Chart.js loaded');
    } else {
        console.error('❌ Chart.js not loaded!');
    }
    
    // Initialize all components
    initializeComponents();
    
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        const welcomeScreen = document.getElementById('welcomeScreen');
        
        if (loadingScreen) loadingScreen.classList.add('hidden');
        if (welcomeScreen) welcomeScreen.classList.remove('hidden');
        
        console.log('✅ Application loaded');
    }, 2000);
});


// Initialize NASA charts when game starts
function selectFarmType(farmType) {
    console.log('Selected farm type:', farmType);
    window.selectedFarmType = farmType;
    
    // Start the game
    showScreen('gameScreen');
    
    // Initialize game
    if (window.farmManager) {
        window.farmManager.setupFarm(farmType, window.selectedLocation);
        window.farmManager.initializeGame();
    }
    
    // Initialize NASA charts and Education
    setTimeout(() => {
        // Initialize NASA Data
        if (window.nasaDataManager) {
            window.nasaDataManager.initialize();
        }
        
        // Initialize Education Manager
        if (window.educationManager) {
            console.log('🎓 Activating education for:', farmType);
            window.educationManager.setFarmingMethod(farmType);
            
            // Show initial welcome content
            showInitialLearningContent(farmType);
            
            // AUTO-REFRESH CONTEXTUAL LEARNING EVERY 10 SECONDS
            setInterval(() => {
                if (window.educationManager && document.getElementById('learningContent')) {
                    // Only refresh if not viewing a lesson
                    const learningContent = document.getElementById('learningContent');
                    if (learningContent && !learningContent.querySelector('.lesson-viewer')) {
                        window.educationManager.displayContextualLearning();
                    }
                }
            }, 10000);
        }
    }, 500);
}



function showFieldExpansionOptions(fieldId) {
    const field = window.farmManager.fields[fieldId];
    if (!field) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'expansionModal';
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="hideModal('expansionModal')"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>📐 Expand Field ${fieldId}</h2>
                <button class="modal-close" onclick="hideModal('expansionModal')">✕</button>
            </div>
            <div class="modal-body">
                <div class="expansion-info">
                    <p><strong>Current Area:</strong> ${field.area.toFixed(2)} hectares</p>
                    <p><strong>Expansion Cost:</strong> $5,000 per hectare</p>
                </div>
                
                <div class="expansion-options">
                    <button class="expansion-option" onclick="expandFieldBy(${fieldId}, 0.5)">
                        <div class="option-size">+0.5 ha</div>
                        <div class="option-cost">$2,500</div>
                    </button>
                    <button class="expansion-option" onclick="expandFieldBy(${fieldId}, 1.0)">
                        <div class="option-size">+1.0 ha</div>
                        <div class="option-cost">$5,000</div>
                    </button>
                    <button class="expansion-option" onclick="expandFieldBy(${fieldId}, 2.0)">
                        <div class="option-size">+2.0 ha</div>
                        <div class="option-cost">$10,000</div>
                    </button>
                    <button class="expansion-option" onclick="expandFieldBy(${fieldId}, 5.0)">
                        <div class="option-size">+5.0 ha</div>
                        <div class="option-cost">$25,000</div>
                    </button>
                </div>
                
                <div class="custom-expansion">
                    <label for="customArea">Custom Area (hectares):</label>
                    <input type="number" id="customArea" min="0.1" max="100" step="0.1" value="1.0">
                    <button class="btn btn--primary" onclick="expandFieldCustom(${fieldId})">
                        Expand Custom Area
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.remove('hidden');
}

function expandFieldBy(fieldId, hectares) {
    if (window.farmManager) {
        window.farmManager.expandField(fieldId, hectares);
        hideModal('expansionModal');
        
        // Refresh field details
        window.farmManager.showFieldDetails(fieldId);
    }
}

function expandFieldCustom(fieldId) {
    const input = document.getElementById('customArea');
    const hectares = parseFloat(input.value);
    
    if (isNaN(hectares) || hectares <= 0) {
        alert('Please enter a valid area!');
        return;
    }
    
    expandFieldBy(fieldId, hectares);
}


function initializeComponents() {
    // Initialize Globe Renderer
    window.globeRenderer = new GlobeRenderer();
    
    // Initialize Farm Manager
    window.farmManager = new FarmManager();
    
    // Initialize NASA Data Manager
    window.nasaDataManager = new NASADataManager();
    
    // Initialize Rooftop Farming
    window.rooftopFarming = new RooftopFarming();
    
    // Initialize Education Manager
    window.educationManager = new EducationManager();
    
    console.log('✅ All components initialized');
}


function showLessons() {
    console.log('📚 Show lessons clicked');
    
    if (window.educationManager && window.educationManager.farmingMethod) {
        console.log('Farming method:', window.educationManager.farmingMethod);
        window.educationManager.displayLessonMenu();
    } else {
        console.warn('No farming method selected yet');
        alert('⚠️ Please start a game first!\n\n1. Select a location from the globe\n2. Choose a farming method\n3. Then access the lessons');
    }
}

function showInitialLearningContent(farmType) {
    const learningContent = document.getElementById('learningContent');
    if (!learningContent) {
        console.error('❌ learningContent element not found');
        return;
    }
    
    const farmInfo = {
        traditional: {
            icon: '🚜',
            name: 'Traditional Farming',
            description: 'Learn large-scale field agriculture using NASA satellite data',
            topics: ['Soil Management', 'Crop Rotation', 'Precision Agriculture', 'NASA Data Integration']
        },
        rooftop: {
            icon: '🏢',
            name: 'Rooftop Farming',
            description: 'Master urban agriculture and hydroponic systems',
            topics: ['Urban Agriculture', 'Hydroponic Systems', 'Space Technology', 'Water Efficiency']
        },
        greenhouse: {
            icon: '🏠',
            name: 'Greenhouse Farming',
            description: 'Control environment for optimal crop production',
            topics: ['Climate Control', 'Pest Management', 'Energy Efficiency', 'Sustainable Operations']
        }
    };
    
    const info = farmInfo[farmType] || farmInfo.traditional;
    
    learningContent.innerHTML = `
        <div class="learning-welcome active">
            <div class="welcome-icon">${info.icon}</div>
            <h3>${info.name} Curriculum</h3>
            <p>${info.description}</p>
            
            <div class="curriculum-topics">
                <h4>📖 What You'll Learn:</h4>
                <ul class="topics-list">
                    ${info.topics.map(topic => `<li>✅ ${topic}</li>`).join('')}
                </ul>
            </div>
            
            <div class="lesson-stats">
                <div class="stat-box">
                    <div class="stat-number">3</div>
                    <div class="stat-label">Lessons Available</div>
                </div>
                <div class="stat-box">
                    <div class="stat-number">0</div>
                    <div class="stat-label">Completed</div>
                </div>
                <div class="stat-box">
                    <div class="stat-number">45</div>
                    <div class="stat-label">Total Points</div>
                </div>
            </div>
            
            <button class="btn btn--primary btn--large" id="viewLessonsBtn" style="margin-top: 1.5rem; width: 100%;">
                📚 View All Lessons
            </button>
            
            <button class="btn btn--outline btn--large" id="smartSuggestionsBtn" style="margin-top: 0.5rem; width: 100%;">
                🎯 Smart Suggestions
            </button>
            
            <div class="learning-tip">
                💡 <strong>Pro Tip:</strong> The Learning Hub will automatically suggest lessons based on your farm conditions!
            </div>
        </div>
    `;
    
    // Add event listeners AFTER HTML is inserted
    setTimeout(() => {
        const viewLessonsBtn = document.getElementById('viewLessonsBtn');
        const smartSuggestionsBtn = document.getElementById('smartSuggestionsBtn');
        
        if (viewLessonsBtn) {
            viewLessonsBtn.addEventListener('click', function() {
                console.log('📚 View Lessons button clicked');
                if (window.educationManager) {
                    console.log('Calling displayLessonMenu...');
                    window.educationManager.displayLessonMenu();
                } else {
                    console.error('❌ educationManager not found');
                }
            });
            console.log('✅ View Lessons button listener added');
        }
        
        if (smartSuggestionsBtn) {
            smartSuggestionsBtn.addEventListener('click', function() {
                console.log('🎯 Smart Suggestions button clicked');
                if (window.educationManager) {
                    window.educationManager.displayContextualLearning();
                } else {
                    console.error('❌ educationManager not found');
                }
            });
            console.log('✅ Smart Suggestions button listener added');
        }
    }, 100);
}


// Add this function to main.js
function debugEducation() {
    console.log('=== EDUCATION DEBUG ===');
    console.log('EducationManager exists:', typeof window.EducationManager);
    console.log('educationManager instance:', window.educationManager);
    console.log('Farming method:', window.educationManager ? window.educationManager.farmingMethod : 'NOT SET');
    console.log('Educational content:', window.educationManager ? window.educationManager.educationalContent : 'NO CONTENT');
    
    // Try to display manually
    if (window.educationManager) {
        console.log('Attempting to display lessons...');
        window.educationManager.displayLessonMenu();
    }
}

// Call this in browser console to test




