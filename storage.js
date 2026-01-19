// Storage Management - LocalStorage utilities
const Storage = {
    keys: {
        TIMER_STATE: 'oregonTrail_timerState',
        GAME_STATE: 'oregonTrail_gameState',
        STATISTICS: 'oregonTrail_statistics',
        SETTINGS: 'oregonTrail_settings'
    },

    // Save timer state
    saveTimerState(state) {
        try {
            localStorage.setItem(this.keys.TIMER_STATE, JSON.stringify(state));
        } catch (error) {
            console.error('Error saving timer state:', error);
        }
    },

    // Load timer state
    loadTimerState() {
        try {
            const data = localStorage.getItem(this.keys.TIMER_STATE);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading timer state:', error);
            return null;
        }
    },

    // Save game state
    saveGameState(state) {
        try {
            localStorage.setItem(this.keys.GAME_STATE, JSON.stringify(state));
        } catch (error) {
            console.error('Error saving game state:', error);
        }
    },

    // Load game state
    loadGameState() {
        try {
            const data = localStorage.getItem(this.keys.GAME_STATE);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading game state:', error);
            return null;
        }
    },

    // Save statistics
    saveStatistics(stats) {
        try {
            localStorage.setItem(this.keys.STATISTICS, JSON.stringify(stats));
        } catch (error) {
            console.error('Error saving statistics:', error);
        }
    },

    // Load statistics
    loadStatistics() {
        try {
            const data = localStorage.getItem(this.keys.STATISTICS);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading statistics:', error);
            return null;
        }
    },

    // Save settings
    saveSettings(settings) {
        try {
            localStorage.setItem(this.keys.SETTINGS, JSON.stringify(settings));
        } catch (error) {
            console.error('Error saving settings:', error);
        }
    },

    // Load settings
    loadSettings() {
        try {
            const data = localStorage.getItem(this.keys.SETTINGS);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading settings:', error);
            return null;
        }
    },

    // Clear all data (reset journey)
    clearAll() {
        try {
            localStorage.removeItem(this.keys.TIMER_STATE);
            localStorage.removeItem(this.keys.GAME_STATE);
            localStorage.removeItem(this.keys.STATISTICS);
            // Keep settings
        } catch (error) {
            console.error('Error clearing data:', error);
        }
    },

    // Check if today's date matches saved date
    isToday(dateString) {
        if (!dateString) return false;
        const savedDate = new Date(dateString);
        const today = new Date();
        return savedDate.toDateString() === today.toDateString();
    }
};
