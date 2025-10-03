/**
 * NASA Farm Navigator - Rooftop Farming Module
 * Specialized module for rooftop farming mechanics and education
 */

class RooftopFarming {
    constructor() {
        this.isActive = false;
        this.rooftopPlots = {};
        this.hydroponicSystems = {};
        this.sustainabilityMetrics = {
            waterEfficiency: 85,
            energyUsage: 0,
            co2Reduction: 0,
            spaceUtilization: 75
        };
        
        // Rooftop-specific crops
        this.rooftopCrops = {
            lettuce: {
                name: 'Lettuce',
                emoji: '🥬',
                growthDays: 45,
                waterUsage: 'Low',
                spaceRequired: 'Small',
                yieldPerPlot: 2.5, // kg
                nutritionalValue: 'High Vitamin K',
                marketPrice: 3.50, // per kg
                difficulty: 'Beginner',
                hydroponicSuitability: 'Excellent'
            },
            tomatoes: {
                name: 'Cherry Tomatoes',
                emoji: '🍅',
                growthDays: 75,
                waterUsage: 'Medium',
                spaceRequired: 'Medium',
                yieldPerPlot: 8.0,
                nutritionalValue: 'Vitamin C, Lycopene',
                marketPrice: 4.00,
                difficulty: 'Intermediate',
                hydroponicSuitability: 'Excellent'
            },
            herbs: {
                name: 'Mixed Herbs',
                emoji: '🌿',
                growthDays: 30,
                waterUsage: 'Very Low',
                spaceRequired: 'Small',
                yieldPerPlot: 1.0,
                nutritionalValue: 'Antioxidants',
                marketPrice: 12.00,
                difficulty: 'Beginner',
                hydroponicSuitability: 'Perfect'
            },
            spinach: {
                name: 'Spinach',
                emoji: '🥬',
                growthDays: 40,
                waterUsage: 'Low',
                spaceRequired: 'Small',
                yieldPerPlot: 3.0,
                nutritionalValue: 'Iron, Folate',
                marketPrice: 3.00,
                difficulty: 'Beginner',
                hydroponicSuitability: 'Excellent'
            },
            microgreens: {
                name: 'Microgreens',
                emoji: '🌱',
                growthDays: 14,
                waterUsage: 'Very Low',
                spaceRequired: 'Very Small',
                yieldPerPlot: 0.5,
                nutritionalValue: 'Concentrated nutrients',
                marketPrice: 25.00,
                difficulty: 'Beginner',
                hydroponicSuitability: 'Perfect'
            },
            peppers: {
                name: 'Bell Peppers',
                emoji: '🫑',
                growthDays: 90,
                waterUsage: 'Medium',
                spaceRequired: 'Large',
                yieldPerPlot: 6.0,
                nutritionalValue: 'Vitamin C',
                marketPrice: 5.00,
                difficulty: 'Advanced',
                hydroponicSuitability: 'Good'
            }
        };
        
        // Initialize rooftop plots
        this.initializeRooftopPlots();
    }

    initializeRooftopPlots() {
        this.rooftopPlots = {
            r1: {
                id: 'r1',
                crop: null,
                plantedDate: null,
                waterLevel: 80,
                nutrientLevel: 75,
                lightExposure: 90,
                temperature: 24, // Celsius
                humidity: 65,
                harvestReady: false,
                systemType: 'NFT', // Nutrient Film Technique
                autoIrrigation: true,
                ledLighting: false
            },
            r2: {
                id: 'r2',
                crop: null,
                plantedDate: null,
                waterLevel: 75,
                nutrientLevel: 80,
                lightExposure: 85,
                temperature: 23,
                humidity: 70,
                harvestReady: false,
                systemType: 'DWC', // Deep Water Culture
                autoIrrigation: true,
                ledLighting: false
            },
            r3: {
                id: 'r3',
                crop: null,
                plantedDate: null,
                waterLevel: 70,
                nutrientLevel: 70,
                lightExposure: 80,
                temperature: 25,
                humidity: 60,
                harvestReady: false,
                systemType: 'Ebb and Flow',
                autoIrrigation: false,
                ledLighting: true
            },
            r4: {
                id: 'r4',
                crop: null,
                plantedDate: null,
                waterLevel: 85,
                nutrientLevel: 85,
                lightExposure: 95,
                temperature: 22,
                humidity: 65,
                harvestReady: false,
                systemType: 'Aeroponic',
                autoIrrigation: true,
                ledLighting: true
            }
        };
    }

    activateRooftopMode() {
        this.isActive = true;
        console.log('🏢 Rooftop farming mode activated');
        
        // Show rooftop farm layout
        const traditionalFarm = document.getElementById('traditionalFarm');
        const rooftopFarm = document.getElementById('rooftopFarm');
        
        if (traditionalFarm) traditionalFarm.classList.add('hidden');
        if (rooftopFarm) rooftopFarm.classList.remove('hidden');
        
        // Update crop selection for rooftop crops
        this.updateCropSelection();
        
        // Initialize rooftop monitoring
        this.startEnvironmentalMonitoring();
        
        // Update learning content
        this.updateRooftopLearningContent();
    }

    updateCropSelection() {
        const cropOptions = document.getElementById('cropOptions');
        if (!cropOptions) return;
        
        cropOptions.innerHTML = '';
        
        Object.entries(this.rooftopCrops).forEach(([key, crop]) => {
            const cropElement = document.createElement('div');
            cropElement.className = 'crop-option rooftop-crop';
            cropElement.onclick = () => this.selectRooftopCrop(key);
            
            cropElement.innerHTML = `
                <div class="crop-emoji">${crop.emoji}</div>
                <div class="crop-name">${crop.name}</div>
                <div class="crop-details">
                    <small>Growth: ${crop.growthDays} days</small><br>
                    <small>Water: ${crop.waterUsage}</small><br>
                    <small>Yield: ${crop.yieldPerPlot}kg</small><br>
                    <small>Price: $${crop.marketPrice}/kg</small>
                </div>
                <div class="hydroponic-rating">
                    🌊 ${crop.hydroponicSuitability}
                </div>
            `;
            
            cropOptions.appendChild(cropElement);
        });
    }

    selectRooftopCrop(cropKey) {
        const selectedPlot = window.farmManager?.selectedField;
        if (!selectedPlot || !this.rooftopPlots[selectedPlot]) {
            alert('Please select a rooftop plot first!');
            return;
        }
        
        const plot = this.rooftopPlots[selectedPlot];
        const crop = this.rooftopCrops[cropKey];
        
        if (plot.crop) {
            alert('This plot already has a crop. Harvest it first!');
            return;
        }
        
        // Plant the crop
        plot.crop = cropKey;
        plot.plantedDate = new Date();
        plot.harvestReady = false;
        
        // Update display
        this.updatePlotDisplay(selectedPlot);
        
        // Hide crop selection
        document.getElementById('cropSelectionPanel')?.classList.add('hidden');
        
        // Show planting success message
        this.showRooftopNotification(`🌱 ${crop.name} planted successfully in ${plot.systemType} system!`);
        
        // Update sustainability metrics
        this.updateSustainabilityMetrics();
        
        // Provide educational information
        this.showCropEducation(crop, plot);
    }

    updatePlotDisplay(plotId) {
        const plot = this.rooftopPlots[plotId];
        const cropContainer = document.getElementById(`rooftop-crop${plotId.replace('r', '')}`);
        const waterLevel = document.getElementById(`rooftop-water${plotId.replace('r', '')}`);
        
        if (!plot || !cropContainer || !waterLevel) return;
        
        if (plot.crop) {
            const crop = this.rooftopCrops[plot.crop];
            const daysGrown = Math.floor((new Date() - new Date(plot.plantedDate)) / (1000 * 60 * 60 * 24));
            const growthPercentage = Math.min(100, (daysGrown / crop.growthDays) * 100);
            
            let growthStage = '🌱'; // Seedling
            if (growthPercentage > 25) growthStage = '🌿'; // Growing
            if (growthPercentage > 50) growthStage = crop.emoji; // Mature
            if (growthPercentage >= 100) {
                growthStage = crop.emoji;
                plot.harvestReady = true;
            }
            
            cropContainer.innerHTML = `${growthStage} ${crop.name}<br><small>${Math.floor(growthPercentage)}% grown</small>`;
            
            // Add harvest ready indicator
            if (plot.harvestReady) {
                cropContainer.classList.add('harvest-ready');
                cropContainer.innerHTML += '<br><span class="harvest-indicator">✨ Ready!</span>';
            }
        } else {
            cropContainer.innerHTML = '🏗️ Empty Plot';
            cropContainer.classList.remove('harvest-ready');
        }
        
        // Update water level display
        waterLevel.innerHTML = `💧 ${plot.waterLevel}%<br><small>${plot.systemType}</small>`;
        
        // Update plot styling based on conditions
        const plotElement = document.querySelector(`[data-field="${plotId}"]`);
        if (plotElement) {
            plotElement.classList.remove('needs-water', 'optimal', 'harvest-ready');
            
            if (plot.waterLevel < 30) {
                plotElement.classList.add('needs-water');
            } else if (plot.waterLevel > 60 && plot.nutrientLevel > 60) {
                plotElement.classList.add('optimal');
            }
            
            if (plot.harvestReady) {
                plotElement.classList.add('harvest-ready');
            }
        }
    }

    handleRooftopPlotClick(plotId) {
        const plot = this.rooftopPlots[plotId];
        if (!plot) return;
        
        const mode = window.farmManager?.currentMode || 'view';
        
        switch (mode) {
            case 'plant':
                if (plot.crop) {
                    this.showRooftopNotification('This plot already has a crop growing!');
                } else {
                    this.showRooftopCropSelection();
                }
                break;
                
            case 'water':
                this.adjustWaterLevel(plotId);
                break;
                
            case 'fertilize':
                this.adjustNutrients(plotId);
                break;
                
            case 'harvest':
                if (plot.harvestReady) {
                    this.harvestRooftopCrop(plotId);
                } else {
                    this.showRooftopNotification('Crop is not ready for harvest yet!');
                }
                break;
                
            default:
                this.showPlotDetails(plotId);
        }
    }

    showRooftopCropSelection() {
        const panel = document.getElementById('cropSelectionPanel');
        if (panel) {
            panel.classList.remove('hidden');
            panel.querySelector('h3').textContent = 'Select Rooftop Crop';
        }
    }

    adjustWaterLevel(plotId) {
        const plot = this.rooftopPlots[plotId];
        
        // Show water adjustment options
        const options = [
            { label: 'Light watering (+10%)', value: 10, cost: 2 },
            { label: 'Normal watering (+20%)', value: 20, cost: 5 },
            { label: 'Deep watering (+30%)', value: 30, cost: 8 }
        ];
        
        this.showRooftopDecisionModal('💧 Water Management', `
            <p>Current water level: <strong>${plot.waterLevel}%</strong></p>
            <p>System: <strong>${plot.systemType}</strong></p>
            <p>Auto-irrigation: <strong>${plot.autoIrrigation ? 'ON' : 'OFF'}</strong></p>
            <p>Choose your watering strategy:</p>
        `, options, (selectedOption) => {
            plot.waterLevel = Math.min(100, plot.waterLevel + selectedOption.value);
            this.updatePlotDisplay(plotId);
            this.updateSustainabilityMetrics();
            this.showRooftopNotification(`💧 Added ${selectedOption.value}% water to plot ${plotId.toUpperCase()}`);
        });
    }

    adjustNutrients(plotId) {
        const plot = this.rooftopPlots[plotId];
        
        const options = [
            { label: 'Basic nutrients (+15%)', value: 15, cost: 5, type: 'NPK' },
            { label: 'Organic nutrients (+20%)', value: 20, cost: 8, type: 'Organic' },
            { label: 'Advanced nutrients (+25%)', value: 25, cost: 12, type: 'Premium' }
        ];
        
        this.showRooftopDecisionModal('🌿 Nutrient Management', `
            <p>Current nutrient level: <strong>${plot.nutrientLevel}%</strong></p>
            <p>Growing: <strong>${plot.crop ? this.rooftopCrops[plot.crop].name : 'Nothing'}</strong></p>
            <p>Choose your nutrient solution:</p>
        `, options, (selectedOption) => {
            plot.nutrientLevel = Math.min(100, plot.nutrientLevel + selectedOption.value);
            this.updatePlotDisplay(plotId);
            this.showRooftopNotification(`🌿 Added ${selectedOption.type} nutrients to plot ${plotId.toUpperCase()}`);
            
            // Boost growth if crop is present
            if (plot.crop) {
                this.boostCropGrowth(plotId, selectedOption.value);
            }
        });
    }

    harvestRooftopCrop(plotId) {
        const plot = this.rooftopPlots[plotId];
        const crop = this.rooftopCrops[plot.crop];
        
        if (!plot.harvestReady) {
            this.showRooftopNotification('Crop is not ready for harvest!');
            return;
        }
        
        // Calculate yield based on conditions
        let yieldMultiplier = 1;
        if (plot.waterLevel > 70) yieldMultiplier += 0.1;
        if (plot.nutrientLevel > 80) yieldMultiplier += 0.15;
        if (plot.lightExposure > 85) yieldMultiplier += 0.1;
        if (plot.ledLighting) yieldMultiplier += 0.05;
        
        const finalYield = crop.yieldPerPlot * yieldMultiplier;
        const revenue = finalYield * crop.marketPrice;
        
        // Update game stats
        if (window.farmManager) {
            window.farmManager.addHarvest({
                crop: crop.name,
                yield: finalYield,
                revenue: revenue,
                farmType: 'rooftop'
            });
        }
        
        // Reset plot
        plot.crop = null;
        plot.plantedDate = null;
        plot.harvestReady = false;
        plot.waterLevel = Math.max(60, plot.waterLevel - 20);
        plot.nutrientLevel = Math.max(50, plot.nutrientLevel - 30);
        
        this.updatePlotDisplay(plotId);
        
        // Show harvest results
        this.showRooftopNotification(`🎉 Harvested ${finalYield.toFixed(1)}kg of ${crop.name}! Revenue: $${revenue.toFixed(2)}`);
        
        // Update sustainability metrics
        this.calculateCO2Reduction(crop, finalYield);
        this.updateSustainabilityMetrics();
    }

    showPlotDetails(plotId) {
        const plot = this.rooftopPlots[plotId];
        const crop = plot.crop ? this.rooftopCrops[plot.crop] : null;
        
        const details = `
            <h4>🏢 Rooftop Plot ${plotId.toUpperCase()}</h4>
            <div class="plot-stats">
                <div class="stat-row">
                    <strong>System Type:</strong> ${plot.systemType}
                </div>
                <div class="stat-row">
                    <strong>Water Level:</strong> ${plot.waterLevel}%
                </div>
                <div class="stat-row">
                    <strong>Nutrients:</strong> ${plot.nutrientLevel}%
                </div>
                <div class="stat-row">
                    <strong>Light Exposure:</strong> ${plot.lightExposure}%
                </div>
                <div class="stat-row">
                    <strong>Temperature:</strong> ${plot.temperature}°C
                </div>
                <div class="stat-row">
                    <strong>Humidity:</strong> ${plot.humidity}%
                </div>
                <div class="stat-row">
                    <strong>Auto-Irrigation:</strong> ${plot.autoIrrigation ? '✅ ON' : '❌ OFF'}
                </div>
                <div class="stat-row">
                    <strong>LED Lighting:</strong> ${plot.ledLighting ? '✅ ON' : '❌ OFF'}
                </div>
                ${crop ? `
                    <hr>
                    <div class="crop-info">
                        <strong>Growing:</strong> ${crop.emoji} ${crop.name}<br>
                        <strong>Days planted:</strong> ${Math.floor((new Date() - new Date(plot.plantedDate)) / (1000 * 60 * 60 * 24))}<br>
                        <strong>Ready for harvest:</strong> ${plot.harvestReady ? '✅ Yes' : '❌ No'}
                    </div>
                ` : '<hr><p><em>No crop planted</em></p>'}
            </div>
        `;
        
        this.updateRooftopLearningContent(details);
    }

    startEnvironmentalMonitoring() {
        // Simulate real-time environmental monitoring
        setInterval(() => {
            Object.keys(this.rooftopPlots).forEach(plotId => {
                const plot = this.rooftopPlots[plotId];
                
                // Simulate environmental changes
                plot.waterLevel = Math.max(0, plot.waterLevel - (Math.random() * 3));
                plot.nutrientLevel = Math.max(0, plot.nutrientLevel - (Math.random() * 2));
                plot.temperature = 20 + Math.random() * 10; // 20-30°C
                plot.humidity = 50 + Math.random() * 30; // 50-80%
                
                // Auto-irrigation system
                if (plot.autoIrrigation && plot.waterLevel < 40) {
                    plot.waterLevel = Math.min(85, plot.waterLevel + 25);
                }
                
                // Update display
                this.updatePlotDisplay(plotId);
            });
        }, 30000); // Every 30 seconds for demo purposes
    }

    updateRooftopLearningContent(customContent = null) {
        const learningContent = document.getElementById('learningContent');
        if (!learningContent) return;
        
        if (customContent) {
            learningContent.innerHTML = customContent;
            return;
        }
        
        learningContent.innerHTML = `
            <div class="learning-topic active">
                <h3>🏢 Rooftop Farming Revolution</h3>
                <p>Learn about urban agriculture and how NASA technology enables efficient rooftop farming systems.</p>
                <div class="topic-points">
                    <div class="point">
                        <span class="point-icon">🌊</span>
                        <span>Hydroponic systems use 90% less water than traditional farming</span>
                    </div>
                    <div class="point">
                        <span class="point-icon">🏙️</span>
                        <span>Urban farming reduces food transportation by up to 95%</span>
                    </div>
                    <div class="point">
                        <span class="point-icon">🌍</span>
                        <span>Rooftop farms can reduce building energy costs by 15%</span>
                    </div>
                    <div class="point">
                        <span class="point-icon">📡</span>
                        <span>NASA sensors monitor optimal growing conditions 24/7</span>
                    </div>
                </div>
                <div class="hydroponic-systems">
                    <h4>🔬 Hydroponic Systems Used:</h4>
                    <ul>
                        <li><strong>NFT:</strong> Nutrient Film Technique - thin nutrient film flows continuously</li>
                        <li><strong>DWC:</strong> Deep Water Culture - roots suspended in oxygenated nutrient solution</li>
                        <li><strong>Ebb and Flow:</strong> Periodic flooding and draining of growing medium</li>
                        <li><strong>Aeroponic:</strong> Roots suspended in air, misted with nutrients</li>
                    </ul>
                </div>
            </div>
        `;
    }

    updateSustainabilityMetrics() {
        const activeCreps = Object.values(this.rooftopPlots).filter(plot => plot.crop).length;
        const totalPlots = Object.keys(this.rooftopPlots).length;
        
        // Calculate metrics
        this.sustainabilityMetrics.spaceUtilization = (activeCreps / totalPlots) * 100;
        this.sustainabilityMetrics.waterEfficiency = this.calculateWaterEfficiency();
        this.sustainabilityMetrics.energyUsage = this.calculateEnergyUsage();
        
        // Update UI if available
        const sustainabilityScore = document.getElementById('sustainabilityScore');
        const sustainabilityFill = document.getElementById('sustainabilityFill');
        
        const overallScore =
            this.sustainabilityMetrics.waterEfficiency * 0.3 +
            this.sustainabilityMetrics.spaceUtilization * 0.3 +
            (100 - this.sustainabilityMetrics.energyUsage) * 0.2 +
            Math.min(100, this.sustainabilityMetrics.co2Reduction * 10) * 0.2;
        
        if (sustainabilityScore) sustainabilityScore.textContent = `${Math.round(overallScore)}%`;
        if (sustainabilityFill) sustainabilityFill.style.width = `${overallScore}%`;
    }

    calculateWaterEfficiency() {
        const totalWaterUsed = Object.values(this.rooftopPlots)
            .reduce((sum, plot) => sum + (100 - plot.waterLevel), 0);
        const activePlots = Object.values(this.rooftopPlots).filter(plot => plot.crop).length;
        
        if (activePlots === 0) return 85; // Default efficiency
        
        return Math.max(50, 100 - (totalWaterUsed / activePlots));
    }

    calculateEnergyUsage() {
        const ledCount = Object.values(this.rooftopPlots)
            .filter(plot => plot.ledLighting).length;
        return (ledCount / Object.keys(this.rooftopPlots).length) * 30; // 30% max energy usage
    }

    calculateCO2Reduction(crop, yield) {
        // Estimate CO2 reduction based on local production vs transportation
        const transportReduction = yield * 0.5; // 0.5kg CO2 per kg of locally grown food
        this.sustainabilityMetrics.co2Reduction += transportReduction;
    }

    showRooftopNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'rooftop-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #10b981, #047857);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-in 3s forwards;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 4000);
    }

    showRooftopDecisionModal(title, content, options, callback) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'modal rooftop-decision-modal';
        modal.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${title}</h2>
                    <button class="modal-close">✕</button>
                </div>
                <div class="modal-body">
                    ${content}
                    <div class="rooftop-options">
                        ${options.map((option, index) => `
                            <button class="btn btn--outline rooftop-option" data-index="${index}">
                                ${option.label}
                                ${option.cost ? `<small>($${option.cost})</small>` : ''}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Option selection handler
        modal.querySelectorAll('.rooftop-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                callback(options[index]);
                document.body.removeChild(modal);
            });
        });
        
        // Close handlers
        modal.querySelector('.modal-close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        modal.querySelector('.modal-backdrop').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
    }

    showCropEducation(crop, plot) {
        const education = `
            <div class="crop-education">
                <h4>🌱 ${crop.name} Education</h4>
                <p><strong>Nutritional Value:</strong> ${crop.nutritionalValue}</p>
                <p><strong>Market Value:</strong> $${crop.marketPrice}/kg</p>
                <p><strong>Hydroponic Suitability:</strong> ${crop.hydroponicSuitability}</p>
                <p><strong>Your System:</strong> ${plot.systemType}</p>
                <div class="growing-tips">
                    <h5>💡 Growing Tips:</h5>
                    <ul>
                        <li>Maintain water level above 60% for optimal growth</li>
                        <li>Check nutrient levels weekly</li>
                        <li>Monitor pH levels (optimal: 5.5-6.5)</li>
                        <li>${plot.systemType === 'NFT' ? 'Ensure continuous nutrient flow' : 
                             plot.systemType === 'DWC' ? 'Maintain proper oxygenation' : 
                             plot.systemType === 'Aeroponic' ? 'Keep misting cycles regular' : 
                             'Monitor flood/drain cycles'}</li>
                    </ul>
                </div>
            </div>
        `;
        
        this.updateRooftopLearningContent(education);
    }

    // Method to handle field clicks in rooftop mode
    handleFieldClick(fieldId) {
        if (this.isActive && fieldId.startsWith('r')) {
            this.handleRooftopPlotClick(fieldId);
        }
    }

    // Get rooftop farming statistics for reports
    getRooftopStats() {
        const stats = {
            totalPlots: Object.keys(this.rooftopPlots).length,
            activePlots: Object.values(this.rooftopPlots).filter(plot => plot.crop).length,
            readyToHarvest: Object.values(this.rooftopPlots).filter(plot => plot.harvestReady).length,
            averageWaterLevel: Object.values(this.rooftopPlots).reduce((sum, plot) => sum + plot.waterLevel, 0) / Object.keys(this.rooftopPlots).length,
            averageNutrientLevel: Object.values(this.rooftopPlots).reduce((sum, plot) => sum + plot.nutrientLevel, 0) / Object.keys(this.rooftopPlots).length,
            sustainabilityMetrics: this.sustainabilityMetrics,
            systemTypes: Object.values(this.rooftopPlots).reduce((systems, plot) => {
                systems[plot.systemType] = (systems[plot.systemType] || 0) + 1;
                return systems;
            }, {})
        };
        
        return stats;
    }
}

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.RooftopFarming = RooftopFarming;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = RooftopFarming;
}
