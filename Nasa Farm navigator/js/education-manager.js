/**
 * NASA Farm Navigator - Education Manager
 * Provides interactive lessons and context-aware learning for different farming methods
 */

class EducationManager {
    constructor() {
        this.currentLesson = null;
        this.completedLessons = [];
        this.farmingMethod = null;
        this.lessonProgress = 0;
        this.currentSuggestions = [];
        
        // Educational content for each farming method
        this.educationalContent = {
            traditional: {
                name: "Traditional Farming",
                icon: "🚜",
                lessons: [
                    {
                        id: "trad-1",
                        title: "Understanding Soil Health",
                        description: "Learn about soil composition, pH levels, and nutrient management",
                        duration: "5 min",
                        content: `
                            <h3>🌱 Soil Health Fundamentals</h3>
                            <p>Healthy soil is the foundation of successful traditional farming.</p>
                            
                            <div class="lesson-section">
                                <h4>Key Components of Healthy Soil:</h4>
                                <ul>
                                    <li><strong>Organic Matter (5-10%):</strong> Decomposed plants and animals provide nutrients</li>
                                    <li><strong>Minerals (45%):</strong> Sand, silt, and clay determine soil texture</li>
                                    <li><strong>Water (25%):</strong> Essential for nutrient transport</li>
                                    <li><strong>Air (25%):</strong> Oxygen for root respiration</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>NASA's Role:</h4>
                                <p>NASA's SMAP satellite measures soil moisture globally, helping farmers:</p>
                                <ul>
                                    <li>Predict crop yields</li>
                                    <li>Optimize irrigation schedules</li>
                                    <li>Prevent crop stress</li>
                                </ul>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Quick Check:</h4>
                                <p>What percentage of healthy soil should be organic matter?</p>
                                <button onclick="educationManager.answerQuiz('trad-1', 'correct')">5-10%</button>
                                <button onclick="educationManager.answerQuiz('trad-1', 'wrong')">20-30%</button>
                                <button onclick="educationManager.answerQuiz('trad-1', 'wrong')">50-60%</button>
                            </div>
                        `,
                        points: 10
                    },
                    {
                        id: "trad-2",
                        title: "Crop Rotation Techniques",
                        description: "Master the art of rotating crops to maintain soil health",
                        duration: "7 min",
                        content: `
                            <h3>🔄 Crop Rotation Benefits</h3>
                            <p>Crop rotation prevents soil depletion and reduces pest buildup.</p>
                            
                            <div class="lesson-section">
                                <h4>Common Rotation Patterns:</h4>
                                <div class="rotation-diagram">
                                    <div class="rotation-year">
                                        <strong>Year 1:</strong> Corn (Heavy Feeder) 🌽
                                    </div>
                                    <div class="rotation-year">
                                        <strong>Year 2:</strong> Soybeans (Nitrogen Fixer) 🫘
                                    </div>
                                    <div class="rotation-year">
                                        <strong>Year 3:</strong> Wheat (Light Feeder) 🌾
                                    </div>
                                    <div class="rotation-year">
                                        <strong>Year 4:</strong> Cover Crop (Soil Builder) 🌿
                                    </div>
                                </div>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>NASA MODIS Data:</h4>
                                <p>Track vegetation health across growing seasons to optimize rotation schedules.</p>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Practice Question:</h4>
                                <p>Why are soybeans good for crop rotation?</p>
                                <button onclick="educationManager.answerQuiz('trad-2', 'correct')">They fix nitrogen in soil</button>
                                <button onclick="educationManager.answerQuiz('trad-2', 'wrong')">They need lots of water</button>
                                <button onclick="educationManager.answerQuiz('trad-2', 'wrong')">They grow quickly</button>
                            </div>
                        `,
                        points: 15
                    },
                    {
                        id: "trad-3",
                        title: "Precision Agriculture with NASA Data",
                        description: "Use satellite data to optimize farming decisions",
                        duration: "10 min",
                        content: `
                            <h3>🛰️ Precision Agriculture</h3>
                            <p>Modern farming uses satellite technology for data-driven decisions.</p>
                            
                            <div class="lesson-section">
                                <h4>NASA Tools for Farmers:</h4>
                                <ul>
                                    <li><strong>SMAP:</strong> Soil moisture monitoring (every 2-3 days)</li>
                                    <li><strong>MODIS:</strong> Temperature & vegetation health (daily)</li>
                                    <li><strong>GPM:</strong> Precipitation tracking (every 30 minutes)</li>
                                    <li><strong>Landsat:</strong> Land cover analysis (every 16 days)</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>Practical Applications:</h4>
                                <ol>
                                    <li>Check SMAP data before irrigating</li>
                                    <li>Monitor NDVI for early stress detection</li>
                                    <li>Use GPM to plan field operations</li>
                                    <li>Track temperature for planting dates</li>
                                </ol>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Challenge:</h4>
                                <p>Which NASA satellite measures soil moisture?</p>
                                <button onclick="educationManager.answerQuiz('trad-3', 'correct')">SMAP</button>
                                <button onclick="educationManager.answerQuiz('trad-3', 'wrong')">Hubble</button>
                                <button onclick="educationManager.answerQuiz('trad-3', 'wrong')">ISS</button>
                            </div>
                        `,
                        points: 20
                    }
                ],
                tips: [
                    "Always check soil moisture before irrigating",
                    "Rotate crops to prevent soil depletion",
                    "Use NASA data to time your planting",
                    "Monitor NDVI to catch crop stress early"
                ]
            },
            
            rooftop: {
                name: "Rooftop Farming",
                icon: "🏢",
                lessons: [
                    {
                        id: "roof-1",
                        title: "Introduction to Urban Agriculture",
                        description: "Learn the basics of growing food on rooftops",
                        duration: "6 min",
                        content: `
                            <h3>🏙️ Urban Rooftop Farming</h3>
                            <p>Transform unused rooftop space into productive farms!</p>
                            
                            <div class="lesson-section">
                                <h4>Benefits of Rooftop Farming:</h4>
                                <ul>
                                    <li>🌡️ Reduces urban heat island effect</li>
                                    <li>🌧️ Manages stormwater runoff</li>
                                    <li>🍅 Provides fresh local produce</li>
                                    <li>🏢 Improves building insulation</li>
                                    <li>💨 Reduces air pollution</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>NASA Technology Application:</h4>
                                <p>Many rooftop systems use hydroponic technology originally developed for space stations!</p>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Quick Quiz:</h4>
                                <p>What is a major benefit of rooftop farming?</p>
                                <button onclick="educationManager.answerQuiz('roof-1', 'correct')">Reduces urban heat</button>
                                <button onclick="educationManager.answerQuiz('roof-1', 'wrong')">Requires more water</button>
                                <button onclick="educationManager.answerQuiz('roof-1', 'wrong')">Takes up ground space</button>
                            </div>
                        `,
                        points: 10
                    },
                    {
                        id: "roof-2",
                        title: "Hydroponic Systems Explained",
                        description: "Master soilless growing techniques",
                        duration: "8 min",
                        content: `
                            <h3>💧 Hydroponic Growing Systems</h3>
                            <p>Grow plants without soil using nutrient-rich water solutions.</p>
                            
                            <div class="lesson-section">
                                <h4>Common Hydroponic Methods:</h4>
                                <div class="system-grid">
                                    <div class="system-card">
                                        <h5>NFT (Nutrient Film Technique)</h5>
                                        <p>Thin film of nutrient solution flows over roots</p>
                                        <strong>Best for:</strong> Lettuce, herbs
                                    </div>
                                    <div class="system-card">
                                        <h5>DWC (Deep Water Culture)</h5>
                                        <p>Roots suspended in oxygenated nutrient solution</p>
                                        <strong>Best for:</strong> Tomatoes, peppers
                                    </div>
                                    <div class="system-card">
                                        <h5>Ebb & Flow</h5>
                                        <p>Periodic flooding and draining cycles</p>
                                        <strong>Best for:</strong> Variety of crops
                                    </div>
                                    <div class="system-card">
                                        <h5>Aeroponic</h5>
                                        <p>Roots misted with nutrient solution</p>
                                        <strong>Best for:</strong> Fast-growing greens
                                    </div>
                                </div>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>Key Parameters to Monitor:</h4>
                                <ul>
                                    <li>pH Level: 5.5-6.5</li>
                                    <li>EC (Electrical Conductivity): 1.2-2.5 mS/cm</li>
                                    <li>Water Temperature: 18-22°C</li>
                                    <li>Dissolved Oxygen: >6 mg/L</li>
                                </ul>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Test Your Knowledge:</h4>
                                <p>What does NFT stand for?</p>
                                <button onclick="educationManager.answerQuiz('roof-2', 'correct')">Nutrient Film Technique</button>
                                <button onclick="educationManager.answerQuiz('roof-2', 'wrong')">New Farming Technology</button>
                                <button onclick="educationManager.answerQuiz('roof-2', 'wrong')">Nitrogen Fixing Treatment</button>
                            </div>
                        `,
                        points: 15
                    },
                    {
                        id: "roof-3",
                        title: "Space-Age Growing: From ISS to Rooftops",
                        description: "Learn how NASA technology enables urban farming",
                        duration: "10 min",
                        content: `
                            <h3>🚀 Space Technology on Earth</h3>
                            <p>NASA's research on growing food in space directly benefits urban farming.</p>
                            
                            <div class="lesson-section">
                                <h4>NASA Innovations Used in Rooftop Farming:</h4>
                                <ul>
                                    <li><strong>LED Growing Lights:</strong> Developed for space stations</li>
                                    <li><strong>Closed-Loop Water Systems:</strong> 95% water efficiency</li>
                                    <li><strong>Aeroponic Technology:</strong> Mist-based growing</li>
                                    <li><strong>Computer Monitoring:</strong> Automated climate control</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>Sustainability Metrics:</h4>
                                <p>Rooftop farms compared to traditional:</p>
                                <ul>
                                    <li>Use 90% less water</li>
                                    <li>Produce 10x more per square meter</li>
                                    <li>Zero pesticides needed</li>
                                    <li>Year-round production possible</li>
                                </ul>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Challenge:</h4>
                                <p>How much water do hydroponic systems save compared to traditional farming?</p>
                                <button onclick="educationManager.answerQuiz('roof-3', 'correct')">90%</button>
                                <button onclick="educationManager.answerQuiz('roof-3', 'wrong')">50%</button>
                                <button onclick="educationManager.answerQuiz('roof-3', 'wrong')">25%</button>
                            </div>
                        `,
                        points: 20
                    }
                ],
                tips: [
                    "Monitor pH daily - it affects nutrient absorption",
                    "Keep water temperature between 18-22°C",
                    "Check dissolved oxygen levels regularly",
                    "LED lights save energy and produce less heat"
                ]
            },
            
            greenhouse: {
                name: "Greenhouse Farming",
                icon: "🏠",
                lessons: [
                    {
                        id: "green-1",
                        title: "Controlled Environment Agriculture",
                        description: "Master climate control for optimal growth",
                        duration: "7 min",
                        content: `
                            <h3>🌡️ Climate Control Mastery</h3>
                            <p>Greenhouses allow precise control of growing conditions.</p>
                            
                            <div class="lesson-section">
                                <h4>Key Environmental Factors:</h4>
                                <ul>
                                    <li><strong>Temperature:</strong> Day (24-28°C), Night (16-20°C)</li>
                                    <li><strong>Humidity:</strong> 60-80% for most crops</li>
                                    <li><strong>CO₂ Levels:</strong> 800-1200 ppm for enhanced growth</li>
                                    <li><strong>Light Duration:</strong> 14-16 hours for vegetables</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>NASA Climate Monitoring:</h4>
                                <p>Use satellite data to optimize greenhouse operations:</p>
                                <ul>
                                    <li>Predict external temperature changes</li>
                                    <li>Adjust heating/cooling proactively</li>
                                    <li>Optimize shading based on solar radiation</li>
                                </ul>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Quiz:</h4>
                                <p>What is the ideal daytime temperature range for most greenhouse crops?</p>
                                <button onclick="educationManager.answerQuiz('green-1', 'correct')">24-28°C</button>
                                <button onclick="educationManager.answerQuiz('green-1', 'wrong')">10-15°C</button>
                                <button onclick="educationManager.answerQuiz('green-1', 'wrong')">35-40°C</button>
                            </div>
                        `,
                        points: 10
                    },
                    {
                        id: "green-2",
                        title: "Integrated Pest Management",
                        description: "Control pests naturally in enclosed environments",
                        duration: "8 min",
                        content: `
                            <h3>🐛 Natural Pest Control</h3>
                            <p>Manage pests without harmful chemicals in greenhouses.</p>
                            
                            <div class="lesson-section">
                                <h4>IPM Strategies:</h4>
                                <ol>
                                    <li><strong>Prevention:</strong> Screening, sanitation, resistant varieties</li>
                                    <li><strong>Monitoring:</strong> Sticky traps, visual inspections</li>
                                    <li><strong>Biological Control:</strong> Beneficial insects</li>
                                    <li><strong>Physical Control:</strong> Hand removal, barriers</li>
                                    <li><strong>Chemical (Last Resort):</strong> Organic pesticides only</li>
                                </ol>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>Beneficial Insects:</h4>
                                <ul>
                                    <li>🐞 Ladybugs → Control aphids</li>
                                    <li>🕷️ Predatory mites → Control spider mites</li>
                                    <li>🦋 Parasitic wasps → Control whiteflies</li>
                                </ul>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Knowledge Check:</h4>
                                <p>What is the first step in IPM?</p>
                                <button onclick="educationManager.answerQuiz('green-2', 'correct')">Prevention</button>
                                <button onclick="educationManager.answerQuiz('green-2', 'wrong')">Chemical spraying</button>
                                <button onclick="educationManager.answerQuiz('green-2', 'wrong')">Burning crops</button>
                            </div>
                        `,
                        points: 15
                    },
                    {
                        id: "green-3",
                        title: "Energy Efficiency & Sustainability",
                        description: "Optimize greenhouse operations for maximum efficiency",
                        duration: "9 min",
                        content: `
                            <h3>♻️ Sustainable Greenhouse Operations</h3>
                            <p>Modern greenhouses can be highly energy-efficient.</p>
                            
                            <div class="lesson-section">
                                <h4>Energy-Saving Technologies:</h4>
                                <ul>
                                    <li><strong>Thermal Screens:</strong> Reduce heat loss at night (40% savings)</li>
                                    <li><strong>LED Grow Lights:</strong> 50% more efficient than HPS</li>
                                    <li><strong>Geothermal Heating:</strong> Use earth's constant temperature</li>
                                    <li><strong>Rainwater Harvesting:</strong> Reduce water costs</li>
                                    <li><strong>Solar Panels:</strong> Generate electricity on-site</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section">
                                <h4>NASA Earth Observations:</h4>
                                <p>Satellite data helps optimize greenhouse energy use:</p>
                                <ul>
                                    <li>Solar radiation forecasting</li>
                                    <li>Temperature prediction</li>
                                    <li>Cloud cover monitoring</li>
                                </ul>
                            </div>
                            
                            <div class="interactive-quiz">
                                <h4>Final Challenge:</h4>
                                <p>How much energy can thermal screens save?</p>
                                <button onclick="educationManager.answerQuiz('green-3', 'correct')">40%</button>
                                <button onclick="educationManager.answerQuiz('green-3', 'wrong')">10%</button>
                                <button onclick="educationManager.answerQuiz('green-3', 'wrong')">80%</button>
                            </div>
                        `,
                        points: 20
                    }
                ],
                tips: [
                    "Maintain consistent temperature - avoid fluctuations",
                    "Use thermal screens to save heating costs",
                    "Monitor humidity to prevent disease",
                    "Implement biological pest control early"
                ]
            }
        };
    }

    setFarmingMethod(method) {
    this.farmingMethod = method;
    console.log('🎓 Education method set to:', method);
    
    // Show lessons directly instead of contextual learning
    setTimeout(() => {
        this.displayLessonMenu();
    }, 500);
}


    displayLessonMenu() {
        
        const content = this.educationalContent[this.farmingMethod];
        if (!content) {
            console.error('No educational content found for:', this.farmingMethod);
            return;
        }

        const completedCount = this.completedLessons.length;
        const totalLessons = content.lessons.length;
        const completionPercent = (completedCount / totalLessons * 100).toFixed(0);

        const menuHTML = `
            <div class="education-menu">
                <div class="education-header">
                    <h3>${content.icon} ${content.name} Curriculum</h3>
                    <p>Complete lessons to unlock farming techniques</p>
                    <div class="completion-badge">
                        ${completedCount} / ${totalLessons} Lessons Completed (${completionPercent}%)
                    </div>
                    <button class="btn btn--outline btn--sm" onclick="educationManager.displayContextualLearning()">
                        🎯 View Smart Suggestions
                    </button>
                </div>
                
                <div class="lessons-grid">
                    ${content.lessons.map((lesson, index) => `
                        <div class="lesson-card ${this.completedLessons.includes(lesson.id) ? 'completed' : ''}" 
                             onclick="educationManager.startLesson('${lesson.id}')">
                            <div class="lesson-number">${index + 1}</div>
                            <div class="lesson-info">
                                <h4>${lesson.title}</h4>
                                <p>${lesson.description}</p>
                                <div class="lesson-meta">
                                    <span>⏱️ ${lesson.duration}</span>
                                    <span>⭐ ${lesson.points} points</span>
                                </div>
                            </div>
                            ${this.completedLessons.includes(lesson.id) ? '<div class="lesson-badge">✅</div>' : ''}
                        </div>
                    `).join('')}
                </div>
                
                <div class="daily-tips">
                    <h4>💡 Pro Tips for ${content.name}</h4>
                    <div class="tips-carousel">
                        ${content.tips.map(tip => `<div class="tip-item">• ${tip}</div>`).join('')}
                    </div>
                </div>
            </div>
        `;

        const learningContent = document.getElementById('learningContent');
        if (learningContent) {
            learningContent.innerHTML = menuHTML;
            
            // Update learning progress bar
            const progressFill = document.getElementById('learningProgress');
            const levelText = document.getElementById('learningLevel');
            
            if (progressFill) progressFill.style.width = completionPercent + '%';
            if (levelText) {
                const level = Math.floor(completedCount / 3) + 1;
                levelText.textContent = `Level ${level}`;
            }
            
            console.log('✅ Lesson menu displayed');
        } else {
            console.error('❌ learningContent element not found');
        }
    }

    startLesson(lessonId) {
        const content = this.educationalContent[this.farmingMethod];
        const lesson = content.lessons.find(l => l.id === lessonId);
        
        if (!lesson) return;

        this.currentLesson = lesson;
        
        const learningContent = document.getElementById('learningContent');
        if (learningContent) {
            learningContent.innerHTML = `
                <div class="lesson-viewer">
                    <div class="lesson-header">
                        <button class="btn btn--outline btn--sm" onclick="educationManager.displayLessonMenu()">
                            ← Back to Lessons
                        </button>
                        <h3>${lesson.title}</h3>
                    </div>
                    <div class="lesson-body">
                        ${lesson.content}
                    </div>
                </div>
            `;
        }
    }

    answerQuiz(lessonId, result) {
        if (result === 'correct') {
            if (!this.completedLessons.includes(lessonId)) {
                this.completedLessons.push(lessonId);
                
                const lesson = this.educationalContent[this.farmingMethod].lessons.find(l => l.id === lessonId);
                
                if (window.farmManager) {
                    window.farmManager.addLearningPoints(lesson.points);
                    window.farmManager.addScore(lesson.points * 10);
                }
                
                alert(`✅ Correct! You earned ${lesson.points} learning points!`);
                this.displayLessonMenu();
            } else {
                alert('✅ Correct! You already completed this lesson.');
            }
        } else {
            alert('❌ Not quite. Try reviewing the lesson content again!');
        }
    }

    /**
     * CONTEXTUAL LEARNING SYSTEM
     * Analyzes farm conditions and provides relevant suggestions
     */
    
    analyzeAndSuggestLearning() {
        if (!window.farmManager) return null;
        
        const farmManager = window.farmManager;
        const fields = farmManager.fields;
        const gameState = farmManager.gameState;
        
        const analysis = {
            lowMoistureFields: [],
            lowHealthFields: [],
            readyToHarvest: [],
            emptyFields: [],
            growingCrops: [],
            waterEfficiency: 0,
            sustainabilityIssues: []
        };
        
        Object.keys(fields).forEach(fieldId => {
            const field = fields[fieldId];
            
            if (field.moisture < 30) {
                analysis.lowMoistureFields.push(fieldId);
            }
            
            if (field.crop && field.health < 50) {
                analysis.lowHealthFields.push(fieldId);
            }
            
            if (field.crop) {
                const crop = farmManager.traditionalCrops[field.crop];
                if (field.daysPlanted >= crop.growthDays) {
                    analysis.readyToHarvest.push({ fieldId, crop: crop.name });
                } else {
                    analysis.growingCrops.push({ fieldId, crop: crop.name, progress: field.daysPlanted / crop.growthDays });
                }
            } else {
                analysis.emptyFields.push(fieldId);
            }
        });
        
        if (gameState.totalYield > 0) {
            analysis.waterEfficiency = (gameState.totalYield / (gameState.waterUsage / 1000)).toFixed(2);
        }
        
        if (gameState.sustainabilityScore < 60) {
            analysis.sustainabilityIssues.push('low_score');
        }
        
        return this.generateContextualLearning(analysis);
    }

    generateContextualLearning(analysis) {
        const suggestions = [];
        
        // Low Moisture Issues
        if (analysis.lowMoistureFields.length > 0) {
            suggestions.push({
                priority: 'high',
                icon: '💧',
                title: 'Water Management Alert',
                issue: `${analysis.lowMoistureFields.length} field(s) have low moisture`,
                fields: analysis.lowMoistureFields,
                lesson: {
                    title: 'Efficient Irrigation Techniques',
                    content: `
                        <div class="contextual-lesson">
                            <h4>🚨 Problem: Low Soil Moisture Detected</h4>
                            <p><strong>Affected Fields:</strong> ${analysis.lowMoistureFields.join(', ')}</p>
                            
                            <div class="lesson-section">
                                <h5>Why This Matters:</h5>
                                <ul>
                                    <li>Crops need consistent moisture for healthy growth</li>
                                    <li>Low moisture causes stress and reduces yield</li>
                                    <li>Water stress can be detected by NASA's SMAP satellite</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section solution">
                                <h5>✅ Solution:</h5>
                                <ol>
                                    <li><strong>Water immediately:</strong> Click "Water" mode and select affected fields</li>
                                    <li><strong>Check SMAP data:</strong> Use NASA satellite data to monitor soil moisture</li>
                                    <li><strong>Set irrigation schedule:</strong> Water before moisture drops below 30%</li>
                                    <li><strong>Consider drip irrigation:</strong> Saves 40-60% water compared to flooding</li>
                                </ol>
                            </div>
                            
                            <div class="nasa-connection">
                                <strong>🛰️ NASA Technology:</strong> SMAP satellite provides soil moisture data every 2-3 days, 
                                helping farmers optimize irrigation timing and save water.
                            </div>
                            
                            <button class="btn btn--primary" onclick="farmManager.setMode('water')">
                                💧 Water Fields Now
                            </button>
                        </div>
                    `,
                    actionable: true
                }
            });
        }
        
        // Low Health Issues
        if (analysis.lowHealthFields.length > 0) {
            suggestions.push({
                priority: 'high',
                icon: '🌿',
                title: 'Crop Health Warning',
                issue: `${analysis.lowHealthFields.length} crop(s) have low health`,
                fields: analysis.lowHealthFields,
                lesson: {
                    title: 'Nutrient Management & Fertilization',
                    content: `
                        <div class="contextual-lesson">
                            <h4>⚠️ Problem: Low Crop Health</h4>
                            <p><strong>Affected Fields:</strong> ${analysis.lowHealthFields.join(', ')}</p>
                            
                            <div class="lesson-section">
                                <h5>Symptoms of Poor Health:</h5>
                                <ul>
                                    <li>Yellowing leaves (Nitrogen deficiency)</li>
                                    <li>Stunted growth (Phosphorus deficiency)</li>
                                    <li>Brown leaf edges (Potassium deficiency)</li>
                                    <li>Pest damage or disease</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section solution">
                                <h5>✅ Recovery Steps:</h5>
                                <ol>
                                    <li><strong>Apply fertilizer:</strong> NPK 10-10-10 for balanced nutrition</li>
                                    <li><strong>Monitor NDVI:</strong> Track vegetation health via satellite</li>
                                    <li><strong>Check for pests:</strong> Early detection prevents spread</li>
                                    <li><strong>Ensure adequate water:</strong> Nutrients need water to reach roots</li>
                                </ol>
                            </div>
                            
                            <div class="nasa-connection">
                                <strong>🛰️ NASA MODIS:</strong> Vegetation indices like NDVI help detect crop stress 
                                before visible symptoms appear, enabling early intervention.
                            </div>
                            
                            <button class="btn btn--primary" onclick="farmManager.setMode('fertilize')">
                                🌿 Fertilize Now
                            </button>
                        </div>
                    `,
                    actionable: true
                }
            });
        }
        
        // Ready to Harvest
        if (analysis.readyToHarvest.length > 0) {
            const cropList = analysis.readyToHarvest.map(h => `Field ${h.fieldId}: ${h.crop}`).join(', ');
            suggestions.push({
                priority: 'medium',
                icon: '🌾',
                title: 'Harvest Window Open',
                issue: `${analysis.readyToHarvest.length} crop(s) ready to harvest`,
                lesson: {
                    title: 'Optimal Harvest Timing',
                    content: `
                        <div class="contextual-lesson">
                            <h4>🎉 Great News: Crops Are Mature!</h4>
                            <p><strong>Ready to Harvest:</strong> ${cropList}</p>
                            
                            <div class="lesson-section">
                                <h5>Harvest Window Considerations:</h5>
                                <ul>
                                    <li><strong>Weather:</strong> Avoid harvesting after rain - reduces quality</li>
                                    <li><strong>Timing:</strong> Morning harvest for leafy greens, afternoon for grains</li>
                                    <li><strong>Equipment:</strong> Ensure machinery is ready and calibrated</li>
                                    <li><strong>Storage:</strong> Have proper storage facilities prepared</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section solution">
                                <h5>✅ Harvest Best Practices:</h5>
                                <ol>
                                    <li>Check GPM precipitation forecast - no rain expected?</li>
                                    <li>Verify grain moisture content (ideal: 13-15%)</li>
                                    <li>Harvest during dry conditions to prevent spoilage</li>
                                    <li>Store properly to maintain quality and value</li>
                                </ol>
                            </div>
                            
                            <div class="tip-box">
                                <strong>💡 Pro Tip:</strong> Delaying harvest beyond optimal window can result in 
                                10-30% yield loss due to shattering, lodging, or weather damage.
                            </div>
                            
                            <button class="btn btn--primary" onclick="farmManager.setMode('harvest')">
                                🌾 Start Harvesting
                            </button>
                        </div>
                    `,
                    actionable: true
                }
            });
        }
        
        // Empty Fields
        if (analysis.emptyFields.length > 0) {
            suggestions.push({
                priority: 'low',
                icon: '🌱',
                title: 'Expansion Opportunity',
                issue: `${analysis.emptyFields.length} empty field(s) available`,
                lesson: {
                    title: 'Crop Selection & Planning',
                    content: `
                        <div class="contextual-lesson">
                            <h4>📈 Opportunity: Expand Production</h4>
                            <p><strong>Available Fields:</strong> ${analysis.emptyFields.join(', ')}</p>
                            
                            <div class="lesson-section">
                                <h5>Crop Selection Factors:</h5>
                                <ul>
                                    <li><strong>Market demand:</strong> What prices are favorable?</li>
                                    <li><strong>Rotation benefits:</strong> Alternate deep/shallow root crops</li>
                                    <li><strong>Resource availability:</strong> Water, labor, equipment</li>
                                    <li><strong>Climate conditions:</strong> Temperature and rainfall patterns</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section solution">
                                <h5>✅ Recommended Actions:</h5>
                                <ol>
                                    <li>Review NASA temperature forecasts for planting conditions</li>
                                    <li>Check SMAP soil moisture to ensure adequate moisture</li>
                                    <li>Select crops based on season (Current: ${window.farmManager.gameState.currentSeason})</li>
                                    <li>Consider crop rotation principles for soil health</li>
                                </ol>
                            </div>
                            
                            <button class="btn btn--primary" onclick="farmManager.setMode('plant')">
                                🌱 Plant Crops
                            </button>
                        </div>
                    `,
                    actionable: true
                }
            });
        }
        
        // Water Efficiency
        if (analysis.waterEfficiency > 0 && analysis.waterEfficiency < 50) {
            suggestions.push({
                priority: 'medium',
                icon: '💧',
                title: 'Water Efficiency Low',
                issue: `Current efficiency: ${analysis.waterEfficiency} bu/1000L`,
                lesson: {
                    title: 'Water Conservation Strategies',
                    content: `
                        <div class="contextual-lesson">
                            <h4>⚠️ Issue: Low Water Use Efficiency</h4>
                            <p><strong>Current Rate:</strong> ${analysis.waterEfficiency} bushels per 1000 liters</p>
                            <p><strong>Target:</strong> 100+ bu/1000L for good efficiency</p>
                            
                            <div class="lesson-section">
                                <h5>Causes of Low Efficiency:</h5>
                                <ul>
                                    <li>Over-watering (water above 80% moisture)</li>
                                    <li>Poor soil health reducing water retention</li>
                                    <li>Evaporation losses from surface irrigation</li>
                                    <li>Low crop yields despite adequate water</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section solution">
                                <h5>✅ Improvement Strategies:</h5>
                                <ol>
                                    <li><strong>Monitor SMAP data:</strong> Only water when moisture drops below 40%</li>
                                    <li><strong>Drip irrigation:</strong> Delivers water directly to roots</li>
                                    <li><strong>Mulching:</strong> Reduces evaporation by 50%</li>
                                    <li><strong>Healthy crops:</strong> Better health = more efficient water use</li>
                                </ol>
                            </div>
                            
                            <div class="stat-comparison">
                                <div class="stat-box">
                                    <div class="stat-label">Your Efficiency</div>
                                    <div class="stat-value bad">${analysis.waterEfficiency}</div>
                                </div>
                                <div class="stat-box">
                                    <div class="stat-label">Target</div>
                                    <div class="stat-value good">100+</div>
                                </div>
                            </div>
                        </div>
                    `,
                    actionable: false
                }
            });
        }
        
        // Sustainability
        if (analysis.sustainabilityIssues.length > 0) {
            const score = window.farmManager.gameState.sustainabilityScore;
            suggestions.push({
                priority: 'high',
                icon: '🌍',
                title: 'Sustainability Alert',
                issue: `Score at ${score}% - needs improvement`,
                lesson: {
                    title: 'Sustainable Farming Practices',
                    content: `
                        <div class="contextual-lesson">
                            <h4>🌍 Issue: Low Sustainability Score</h4>
                            <p><strong>Current Score:</strong> ${score}% (Target: 75%+)</p>
                            
                            <div class="lesson-section">
                                <h5>Impact on Sustainability:</h5>
                                <ul>
                                    <li>Excessive water use</li>
                                    <li>Chemical fertilizer overuse</li>
                                    <li>Poor crop rotation practices</li>
                                    <li>Soil degradation</li>
                                </ul>
                            </div>
                            
                            <div class="lesson-section solution">
                                <h5>✅ Sustainable Improvements:</h5>
                                <ol>
                                    <li><strong>Crop rotation:</strong> Rotate legumes with cereals</li>
                                    <li><strong>Cover crops:</strong> Prevent soil erosion</li>
                                    <li><strong>Precision agriculture:</strong> Use NASA data for targeted input</li>
                                    <li><strong>Water conservation:</strong> Monitor SMAP before irrigating</li>
                                    <li><strong>Organic practices:</strong> Reduce chemical dependency</li>
                                </ol>
                            </div>
                            
                            <div class="sustainability-meter-detail">
                                <div class="meter-bar">
                                    <div class="meter-fill" style="width: ${score}%; background: ${score < 50 ? '#ef4444' : score < 75 ? '#f59e0b' : '#10b981'}"></div>
                                </div>
                                <div class="meter-labels">
                                    <span>Poor</span>
                                    <span>Fair</span>
                                    <span>Good</span>
                                    <span>Excellent</span>
                                </div>
                            </div>
                        </div>
                    `,
                    actionable: false
                }
            });
        }
        
        return suggestions;
    }

    displayContextualLearning() {
        const suggestions = this.analyzeAndSuggestLearning();
        
        if (!suggestions || suggestions.length === 0) {
            this.displayLessonMenu();
            return;
        }
        
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        suggestions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
        
        const learningContent = document.getElementById('learningContent');
        if (!learningContent) return;
        
        learningContent.innerHTML = `
            <div class="contextual-learning-view">
                <div class="contextual-header">
                    <h3>🎓 Smart Learning Suggestions</h3>
                    <p>Based on your current farm conditions</p>
                    <button class="btn btn--outline btn--sm" onclick="educationManager.displayLessonMenu()">
                        📚 View All Lessons
                    </button>
                </div>
                
                <div class="suggestions-list">
                    ${suggestions.map((suggestion, index) => `
                        <div class="suggestion-card priority-${suggestion.priority}" onclick="educationManager.showSuggestionDetail(${index})">
                            <div class="suggestion-icon">${suggestion.icon}</div>
                            <div class="suggestion-info">
                                <h4>${suggestion.title}</h4>
                                <p>${suggestion.issue}</p>
                            </div>
                            <div class="suggestion-arrow">→</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        this.currentSuggestions = suggestions;
    }

    showSuggestionDetail(index) {
        if (!this.currentSuggestions || !this.currentSuggestions[index]) return;
        
        const suggestion = this.currentSuggestions[index];
        const learningContent = document.getElementById('learningContent');
        
        if (learningContent) {
            learningContent.innerHTML = `
                <div class="lesson-viewer">
                    <div class="lesson-header">
                        <button class="btn btn--outline btn--sm" onclick="educationManager.displayContextualLearning()">
                            ← Back to Suggestions
                        </button>
                        <h3>${suggestion.icon} ${suggestion.lesson.title}</h3>
                    </div>
                    <div class="lesson-body">
                        ${suggestion.lesson.content}
                    </div>
                </div>
            `;
        }
    }
}

// Export
if (typeof window !== 'undefined') {
    window.EducationManager = EducationManager;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = EducationManager;
}
