// Pomodoro Timer Logic
class PomodoroTimer {
    constructor() {
        // Timer configuration (in seconds)
        this.config = {
            FOCUS_TIME: 25 * 60,      // 25 minutes
            SHORT_BREAK: 5 * 60,      // 5 minutes
            LONG_BREAK: 15 * 60,      // 15 minutes
            POMODOROS_UNTIL_LONG: 4   // Long break after 4 pomodoros
        };

        // Timer state
        this.state = {
            currentPhase: 'focus',     // 'focus', 'shortBreak', 'longBreak'
            timeRemaining: this.config.FOCUS_TIME,
            isRunning: false,
            completedPomodoros: 0,     // Session count
            cycleCount: 0,             // Current position in 4-pomodoro cycle (0-3)
            todayPomodoros: 0          // Today's total
        };

        this.intervalId = null;
        this.callbacks = {
            onTick: null,
            onPhaseComplete: null,
            onPhaseChange: null
        };

        // Load saved state
        this.loadState();
    }

    // Load saved state from localStorage
    loadState() {
        const saved = Storage.loadTimerState();
        if (saved) {
            // Only restore if from today
            if (Storage.isToday(saved.lastUpdate)) {
                this.state.todayPomodoros = saved.todayPomodoros || 0;
            } else {
                // New day, reset daily counter
                this.state.todayPomodoros = 0;
            }
        }
    }

    // Save state to localStorage
    saveState() {
        const stateToSave = {
            ...this.state,
            lastUpdate: new Date().toISOString()
        };
        Storage.saveTimerState(stateToSave);
    }

    // Register callbacks
    on(event, callback) {
        this.callbacks[event] = callback;
    }

    // Start timer
    start() {
        if (this.state.isRunning) return;

        this.state.isRunning = true;
        this.intervalId = setInterval(() => this.tick(), 1000);
        this.notify('onTick', this.state);
    }

    // Pause timer
    pause() {
        if (!this.state.isRunning) return;

        this.state.isRunning = false;
        clearInterval(this.intervalId);
        this.intervalId = null;
        this.saveState();
        this.notify('onTick', this.state);
    }

    // Reset current phase
    reset() {
        this.pause();
        this.state.timeRemaining = this.getPhaseTime(this.state.currentPhase);
        this.notify('onTick', this.state);
    }

    // Skip to next phase
    skip() {
        this.pause();
        this.completePhase();
    }

    // Timer tick (called every second)
    tick() {
        if (!this.state.isRunning) return;

        this.state.timeRemaining--;

        if (this.state.timeRemaining <= 0) {
            this.completePhase();
        }

        this.notify('onTick', this.state);
    }

    // Handle phase completion
    completePhase() {
        const completedPhase = this.state.currentPhase;

        // If focus session completed, increment counters
        if (completedPhase === 'focus') {
            this.state.completedPomodoros++;
            this.state.todayPomodoros++;
            this.state.cycleCount = (this.state.cycleCount + 1) % this.config.POMODOROS_UNTIL_LONG;
        }

        // Notify phase completion
        this.notify('onPhaseComplete', {
            phase: completedPhase,
            completedPomodoros: this.state.completedPomodoros,
            todayPomodoros: this.state.todayPomodoros
        });

        // Determine next phase
        const nextPhase = this.getNextPhase(completedPhase);
        this.changePhase(nextPhase);
    }

    // Change to a new phase
    changePhase(newPhase) {
        this.state.currentPhase = newPhase;
        this.state.timeRemaining = this.getPhaseTime(newPhase);
        this.state.isRunning = false;

        this.saveState();
        this.notify('onPhaseChange', this.state);
        this.notify('onTick', this.state);
    }

    // Get next phase based on current phase
    getNextPhase(currentPhase) {
        if (currentPhase === 'focus') {
            // After focus, check if it's time for long break
            if (this.state.cycleCount === 0) {
                return 'longBreak';
            } else {
                return 'shortBreak';
            }
        } else {
            // After any break, return to focus
            return 'focus';
        }
    }

    // Get time for a specific phase
    getPhaseTime(phase) {
        switch (phase) {
            case 'focus':
                return this.config.FOCUS_TIME;
            case 'shortBreak':
                return this.config.SHORT_BREAK;
            case 'longBreak':
                return this.config.LONG_BREAK;
            default:
                return this.config.FOCUS_TIME;
        }
    }

    // Get current state
    getState() {
        return { ...this.state };
    }

    // Format time for display
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    // Get phase display name
    getPhaseDisplayName(phase) {
        switch (phase) {
            case 'focus':
                return 'FOCUS TIME';
            case 'shortBreak':
                return 'SHORT BREAK';
            case 'longBreak':
                return 'LONG BREAK';
            default:
                return 'FOCUS TIME';
        }
    }

    // Check if current phase is a break
    isBreakPhase() {
        return this.state.currentPhase === 'shortBreak' ||
               this.state.currentPhase === 'longBreak';
    }

    // Check if current phase is focus
    isFocusPhase() {
        return this.state.currentPhase === 'focus';
    }

    // Get cycle progress (1-4)
    getCycleProgress() {
        return this.state.cycleCount + 1;
    }

    // Notify callback
    notify(event, data) {
        if (this.callbacks[event]) {
            this.callbacks[event](data);
        }
    }

    // Reset all timer state (new session)
    resetSession() {
        this.pause();
        this.state = {
            currentPhase: 'focus',
            timeRemaining: this.config.FOCUS_TIME,
            isRunning: false,
            completedPomodoros: 0,
            cycleCount: 0,
            todayPomodoros: this.state.todayPomodoros // Preserve today's count
        };
        this.saveState();
        this.notify('onTick', this.state);
        this.notify('onPhaseChange', this.state);
    }
}
