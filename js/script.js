// Feature descriptions
const riderFeatureDescriptions = {
    'default': 'Choose a feature to see it in the rider app',
    'pre-schedule': 'Book long trips up to 7 days in advance with locked pricing and guaranteed pickup',
    'planned-stops': 'Add planned stops for gas, rest, or food - timer pauses and driver sees it upfront',
    'amenities': 'View driver amenities and Long Trip Pro badge before confirming your ride'
};

const driverFeatureDescriptions = {
    'default': 'Choose a feature to see it in the driver app',
    'return-guarantee': 'Earn 50% fare bonus if no return trip within 60 minutes - reduces deadhead risk',
    'trip-preview': 'See full destination and route before accepting - make informed decisions',
    'long-trip-badge': 'Enroll in Long Trip Pro program for priority matching and higher earnings'
};

// Rider App Functions
function openRiderApp() {
    const homeScreen = document.getElementById('riderHomeScreen');
    const appScreen = document.getElementById('riderAppScreen');

    appScreen.classList.add('active');

    setTimeout(() => {
        homeScreen.style.display = 'none';
    }, 400);
}

function closeRiderApp() {
    const homeScreen = document.getElementById('riderHomeScreen');
    const appScreen = document.getElementById('riderAppScreen');
    const select = document.getElementById('riderFeatureSelect');

    homeScreen.style.display = 'block';
    appScreen.classList.remove('active');

    // Reset dropdown
    select.value = 'default';
    updateRiderDescription('default');

    // Hide all features
    hideAllRiderFeatures();
}

function switchRiderFeature() {
    const select = document.getElementById('riderFeatureSelect');
    const selectedFeature = select.value;

    updateRiderDescription(selectedFeature);
    hideAllRiderFeatures();

    if (selectedFeature !== 'default') {
        openRiderApp();

        setTimeout(() => {
            const featureElement = document.getElementById(`rider-${selectedFeature}`);
            if (featureElement) {
                featureElement.classList.add('active');
            }
        }, 500);
    } else {
        closeRiderApp();
    }
}

function updateRiderDescription(feature) {
    const description = document.getElementById('riderDescription');
    description.textContent = riderFeatureDescriptions[feature] || riderFeatureDescriptions['default'];
}

function hideAllRiderFeatures() {
    const features = document.querySelectorAll('#riderAppScreen .feature-overlay');
    features.forEach(feature => {
        feature.classList.remove('active');
    });
}

// Driver App Functions
function openDriverApp() {
    const homeScreen = document.getElementById('driverHomeScreen');
    const appScreen = document.getElementById('driverAppScreen');

    appScreen.classList.add('active');

    setTimeout(() => {
        homeScreen.style.display = 'none';
    }, 400);
}

function closeDriverApp() {
    const homeScreen = document.getElementById('driverHomeScreen');
    const appScreen = document.getElementById('driverAppScreen');
    const select = document.getElementById('driverFeatureSelect');

    homeScreen.style.display = 'block';
    appScreen.classList.remove('active');

    // Reset dropdown
    select.value = 'default';
    updateDriverDescription('default');

    // Hide all features
    hideAllDriverFeatures();
}

function switchDriverFeature() {
    const select = document.getElementById('driverFeatureSelect');
    const selectedFeature = select.value;

    updateDriverDescription(selectedFeature);
    hideAllDriverFeatures();

    if (selectedFeature !== 'default') {
        openDriverApp();

        setTimeout(() => {
            const featureElement = document.getElementById(`driver-${selectedFeature}`);
            if (featureElement) {
                featureElement.classList.add('active');
            }
        }, 500);
    } else {
        closeDriverApp();
    }
}

function updateDriverDescription(feature) {
    const description = document.getElementById('driverDescription');
    description.textContent = driverFeatureDescriptions[feature] || driverFeatureDescriptions['default'];
}

function hideAllDriverFeatures() {
    const features = document.querySelectorAll('#driverAppScreen .feature-overlay');
    features.forEach(feature => {
        feature.classList.remove('active');
    });
}

function hideDriverFeature() {
    hideAllDriverFeatures();
}

// Simulation state
let simulationState = {
    isPlaying: false,
    isPaused: false,
    currentStep: 0,
    timer: null,
    progressTimer: null,
    remainingTime: 5000,
    currentProgress: 0,
    pauseTime: null,
    features: [
        { type: 'rider', value: 'pre-schedule', name: 'Pre-Scheduled Long Trip (Rider)' },
        { type: 'rider', value: 'planned-stops', name: 'Planned Stops Feature (Rider)' },
        { type: 'rider', value: 'amenities', name: 'Trip Amenities View (Rider)' },
        { type: 'driver', value: 'return-guarantee', name: 'Return Trip Guarantee (Driver)' },
        { type: 'driver', value: 'trip-preview', name: 'Transparent Trip Preview (Driver)' },
        { type: 'driver', value: 'long-trip-badge', name: 'Long Trip Badge & Priority (Driver)' }
    ]
};

// Toggle simulation play/pause/resume
function toggleSimulation() {
    if (!simulationState.isPlaying) {
        startSimulation();
    } else if (simulationState.isPaused) {
        resumeSimulation();
    } else {
        pauseSimulation();
    }
}

// Start automated simulation
function startSimulation() {
    simulationState.isPlaying = true;
    simulationState.isPaused = false;
    simulationState.currentStep = 0;
    simulationState.remainingTime = 5000;
    simulationState.currentProgress = 0;

    const btn = document.getElementById('playSimulationBtn');
    const stopBtn = document.getElementById('stopSimulationBtn');
    const progress = document.getElementById('simulationProgress');
    const icon = btn.querySelector('.play-icon');
    const text = btn.querySelector('.play-text');

    btn.classList.add('playing');
    btn.classList.remove('paused');
    stopBtn.style.display = 'flex';
    icon.textContent = '⏸';
    text.textContent = 'Pause';
    progress.classList.add('active');

    playNextFeature();
}

// Pause simulation
function pauseSimulation() {
    simulationState.isPaused = true;
    simulationState.pauseTime = Date.now();

    // Clear timers
    if (simulationState.timer) {
        clearTimeout(simulationState.timer);
    }
    if (simulationState.progressTimer) {
        clearInterval(simulationState.progressTimer);
    }

    const btn = document.getElementById('playSimulationBtn');
    const icon = btn.querySelector('.play-icon');
    const text = btn.querySelector('.play-text');
    const progressText = document.getElementById('progressText');

    btn.classList.add('paused');
    icon.textContent = '▶';
    text.textContent = 'Resume';

    // Update progress text to show paused state
    const feature = simulationState.features[simulationState.currentStep];
    progressText.textContent = `⏸ PAUSED: ${feature.name} (${simulationState.currentStep + 1}/${simulationState.features.length})`;
}

// Resume simulation
function resumeSimulation() {
    simulationState.isPaused = false;

    const btn = document.getElementById('playSimulationBtn');
    const icon = btn.querySelector('.play-icon');
    const text = btn.querySelector('.play-text');

    btn.classList.remove('paused');
    icon.textContent = '⏸';
    text.textContent = 'Pause';

    // Resume from where we left off
    continueFeature();
}

// Stop simulation
function stopSimulation() {
    simulationState.isPlaying = false;
    simulationState.isPaused = false;

    if (simulationState.timer) {
        clearTimeout(simulationState.timer);
    }
    if (simulationState.progressTimer) {
        clearInterval(simulationState.progressTimer);
    }

    const btn = document.getElementById('playSimulationBtn');
    const stopBtn = document.getElementById('stopSimulationBtn');
    const progress = document.getElementById('simulationProgress');
    const progressFill = document.getElementById('progressFill');
    const icon = btn.querySelector('.play-icon');
    const text = btn.querySelector('.play-text');

    btn.classList.remove('playing', 'paused');
    stopBtn.style.display = 'none';
    icon.textContent = '▶';
    text.textContent = 'Play Simulation';
    progress.classList.remove('active');
    progressFill.style.width = '0%';

    // Reset to default state
    document.getElementById('riderFeatureSelect').value = 'default';
    document.getElementById('driverFeatureSelect').value = 'default';
    closeRiderApp();
    closeDriverApp();
}

// Play next feature in sequence
function playNextFeature() {
    if (!simulationState.isPlaying) return;

    const features = simulationState.features;
    const step = simulationState.currentStep;

    if (step >= features.length) {
        // All features shown, stop
        stopSimulation();
        return;
    }

    const feature = features[step];
    const progressText = document.getElementById('progressText');
    const progressFill = document.getElementById('progressFill');

    // Update progress text
    progressText.textContent = `Showing: ${feature.name} (${step + 1}/${features.length})`;

    // Show the feature
    if (feature.type === 'rider') {
        document.getElementById('riderFeatureSelect').value = feature.value;
        switchRiderFeature();
    } else {
        document.getElementById('driverFeatureSelect').value = feature.value;
        switchDriverFeature();
    }

    // Reset for new feature
    simulationState.remainingTime = 5000;
    simulationState.currentProgress = 0;

    // Start the timer
    startFeatureTimer();
}

// Start/Continue feature timer
function startFeatureTimer() {
    const progressFill = document.getElementById('progressFill');
    const totalTime = 5000;
    let elapsed = 0;

    simulationState.progressTimer = setInterval(() => {
        if (simulationState.isPaused) return;

        elapsed += 50;
        simulationState.remainingTime = totalTime - elapsed;
        const progress = (elapsed / totalTime) * 100;
        simulationState.currentProgress = progress;

        if (progress > 100) {
            progressFill.style.width = '100%';
        } else {
            progressFill.style.width = progress + '%';
        }
    }, 50);

    // Move to next feature after time elapses
    simulationState.timer = setTimeout(() => {
        if (simulationState.progressTimer) {
            clearInterval(simulationState.progressTimer);
        }
        progressFill.style.width = '0%';
        simulationState.currentStep++;
        playNextFeature();
    }, totalTime);
}

// Continue feature after pause
function continueFeature() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const feature = simulationState.features[simulationState.currentStep];

    // Update progress text
    progressText.textContent = `Showing: ${feature.name} (${simulationState.currentStep + 1}/${simulationState.features.length})`;

    let elapsed = (simulationState.currentProgress / 100) * 5000;
    const remainingTime = 5000 - elapsed;

    simulationState.progressTimer = setInterval(() => {
        if (simulationState.isPaused) return;

        elapsed += 50;
        const progress = (elapsed / 5000) * 100;
        simulationState.currentProgress = progress;

        if (progress > 100) {
            progressFill.style.width = '100%';
        } else {
            progressFill.style.width = progress + '%';
        }
    }, 50);

    // Move to next feature after remaining time
    simulationState.timer = setTimeout(() => {
        if (simulationState.progressTimer) {
            clearInterval(simulationState.progressTimer);
        }
        progressFill.style.width = '0%';
        simulationState.currentStep++;
        playNextFeature();
    }, remainingTime);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateTime();
    setInterval(updateTime, 60000);

    // Add interaction handlers
    addInteractionHandlers();
});

function updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}`;

    const timeElements = document.querySelectorAll('.time');
    timeElements.forEach(element => {
        if (element.textContent.includes('✈️')) {
            element.textContent = `${timeString} ✈️`;
        } else {
            element.textContent = timeString;
        }
    });
}

function addInteractionHandlers() {
    // Stop button interactions
    const stopButtons = document.querySelectorAll('.stop-btn');
    stopButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            stopButtons.forEach(b => b.style.background = '#2a2a2a');
            btn.style.background = '#667eea';
            setTimeout(() => {
                btn.style.background = '';
            }, 300);
        });
    });

    // Action button interactions
    const actionButtons = document.querySelectorAll('.accept-btn, .decline-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        });
    });
}
