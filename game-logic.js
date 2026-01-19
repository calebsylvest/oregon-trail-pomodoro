// Oregon Trail Game Logic
class OregonTrailGame {
    constructor() {
        // Game configuration
        this.config = {
            TOTAL_DISTANCE: 2000,        // Total miles to Oregon City
            MILES_PER_POMODORO: 15,      // Miles gained per completed focus session
            STARTING_LOCATION: 'Independence, MO',
            DESTINATION: 'Oregon City',
            SUPPLY_DRAIN_RATE: 2,        // Supplies used per pomodoro
        };

        // Game state
        this.state = {
            miles: 0,
            health: 100,
            supplies: 100,
            morale: 100,
            wagonCondition: 100,
            currentLocation: this.config.STARTING_LOCATION,
            eventsHistory: [],           // Track completed events
            journeyStartDate: new Date().toISOString(),
            lastEventMiles: 0,           // Track when last event occurred
            victoryAchieved: false
        };

        this.callbacks = {
            onStateChange: null,
            onVictory: null,
            onGameOver: null
        };

        // Load saved state
        this.loadState();
    }

    // Load saved state from localStorage
    loadState() {
        const saved = Storage.loadGameState();
        if (saved) {
            this.state = { ...this.state, ...saved };
        }
    }

    // Save state to localStorage
    saveState() {
        Storage.saveGameState(this.state);
    }

    // Register callbacks
    on(event, callback) {
        this.callbacks[event] = callback;
    }

    // Handle completed pomodoro
    onPomodoroComplete() {
        // Add miles
        const milesGained = this.config.MILES_PER_POMODORO;
        this.state.miles += milesGained;

        // Drain supplies
        this.modifyResource('supplies', -this.config.SUPPLY_DRAIN_RATE);

        // Update location based on miles
        this.updateLocation();

        // Check for victory
        if (this.state.miles >= this.config.TOTAL_DISTANCE) {
            this.achieveVictory();
            return;
        }

        this.saveState();
        this.notify('onStateChange', this.state);

        return {
            milesGained,
            totalMiles: this.state.miles
        };
    }

    // Modify a resource (health, supplies, morale, wagonCondition)
    modifyResource(resource, amount) {
        if (!this.state.hasOwnProperty(resource)) return;

        this.state[resource] += amount;

        // Clamp between 0 and 100
        this.state[resource] = Math.max(0, Math.min(100, this.state[resource]));

        // Check for game over conditions
        if (this.state.health <= 0 || this.state.supplies <= 0) {
            this.gameOver();
        }

        this.saveState();
        this.notify('onStateChange', this.state);
    }

    // Update location based on miles traveled
    updateLocation() {
        const miles = this.state.miles;

        if (miles < 200) {
            this.state.currentLocation = 'Kansas River Crossing';
        } else if (miles < 400) {
            this.state.currentLocation = 'Alcove Spring';
        } else if (miles < 600) {
            this.state.currentLocation = 'Fort Kearny, NE';
        } else if (miles < 800) {
            this.state.currentLocation = 'Courthouse Rock';
        } else if (miles < 1000) {
            this.state.currentLocation = 'Fort Laramie, WY';
        } else if (miles < 1200) {
            this.state.currentLocation = 'Independence Rock';
        } else if (miles < 1400) {
            this.state.currentLocation = 'South Pass';
        } else if (miles < 1600) {
            this.state.currentLocation = 'Fort Hall, ID';
        } else if (miles < 1800) {
            this.state.currentLocation = 'Snake River';
        } else if (miles < 2000) {
            this.state.currentLocation = 'Blue Mountains';
        } else {
            this.state.currentLocation = this.config.DESTINATION;
        }
    }

    // Get current state
    getState() {
        return { ...this.state };
    }

    // Get progress percentage
    getProgressPercentage() {
        return Math.min(100, (this.state.miles / this.config.TOTAL_DISTANCE) * 100);
    }

    // Check if should trigger event
    shouldTriggerEvent() {
        // Trigger event if it's been at least 30 miles since last event
        const milesSinceLastEvent = this.state.miles - this.state.lastEventMiles;
        return milesSinceLastEvent >= 30 || this.state.lastEventMiles === 0;
    }

    // Get appropriate event for current state
    getEvent() {
        if (!this.shouldTriggerEvent()) return null;

        const event = TrailEvents.getContextualEvent(this.state);
        return event;
    }

    // Apply event outcome
    applyEventOutcome(eventId, choice) {
        const outcome = choice.outcome;
        let result;

        // Determine success or failure
        const success = Math.random() < choice.successChance;
        result = success ? outcome.success : outcome.failure;

        // Apply changes
        if (result.miles) this.state.miles += result.miles;
        if (result.health) this.modifyResource('health', result.health);
        if (result.supplies) this.modifyResource('supplies', result.supplies);
        if (result.morale) this.modifyResource('morale', result.morale);
        if (result.wagonCondition) this.modifyResource('wagonCondition', result.wagonCondition);

        // Update last event miles
        this.state.lastEventMiles = this.state.miles;

        // Record event in history
        if (!this.state.eventsHistory.includes(eventId)) {
            this.state.eventsHistory.push(eventId);
        }

        this.updateLocation();
        this.saveState();
        this.notify('onStateChange', this.state);

        return {
            success,
            message: result.message,
            skipNext: result.skipNext || false
        };
    }

    // Achieve victory
    achieveVictory() {
        this.state.victoryAchieved = true;
        this.state.miles = this.config.TOTAL_DISTANCE;
        this.state.currentLocation = this.config.DESTINATION;
        this.saveState();
        this.notify('onVictory', this.state);
    }

    // Game over
    gameOver() {
        this.notify('onGameOver', this.state);
    }

    // Reset game
    resetGame() {
        this.state = {
            miles: 0,
            health: 100,
            supplies: 100,
            morale: 100,
            wagonCondition: 100,
            currentLocation: this.config.STARTING_LOCATION,
            eventsHistory: [],
            journeyStartDate: new Date().toISOString(),
            lastEventMiles: 0,
            victoryAchieved: false
        };
        this.saveState();
        this.notify('onStateChange', this.state);
    }

    // Notify callback
    notify(event, data) {
        if (this.callbacks[event]) {
            this.callbacks[event](data);
        }
    }

    // Get days since journey started
    getDaysSinceStart() {
        const start = new Date(this.state.journeyStartDate);
        const now = new Date();
        const diffTime = Math.abs(now - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }

    // Get status message based on resources
    getStatusMessage() {
        const { health, supplies, morale, wagonCondition } = this.state;

        // Critical warnings
        if (health < 20) return '⚠️ CRITICAL: Your party is severely ill!';
        if (supplies < 20) return '⚠️ CRITICAL: Running out of supplies!';

        // Warnings
        if (health < 40) return '⚠️ Warning: Health is low. Consider resting.';
        if (supplies < 40) return '⚠️ Warning: Supplies running low. Find a trading post.';
        if (wagonCondition < 40) return '⚠️ Warning: Wagon needs repairs soon.';
        if (morale < 40) return '😔 Morale is low. The party needs encouragement.';

        // Good status
        if (health > 80 && supplies > 80 && morale > 80) {
            return '✨ Everyone is in great spirits! The journey goes well.';
        }

        return 'The journey continues...';
    }
}
