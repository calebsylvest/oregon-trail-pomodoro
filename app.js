// Main Application Controller
class OregonTrailPomodoroApp {
    constructor() {
        // Initialize systems
        this.timer = new PomodoroTimer();
        this.game = new OregonTrailGame();

        // UI state
        this.gameLocked = false;
        this.currentEvent = null;
        this.skipNextPomodoro = false;
        this.notificationsEnabled = false;

        // Audio context for sound effects
        this.audioContext = null;

        // Initialize
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupTimerCallbacks();
        this.setupGameCallbacks();
        this.updateUI();
        this.checkNotificationPermission();
    }

    // Setup event listeners
    setupEventListeners() {
        // Timer controls
        document.getElementById('startBtn').addEventListener('click', () => this.startTimer());
        document.getElementById('pauseBtn').addEventListener('click', () => this.pauseTimer());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetTimer());
        document.getElementById('skipBtn').addEventListener('click', () => this.skipPhase());

        // UI controls
        document.getElementById('toggleStats').addEventListener('click', () => this.toggleStats());
        document.getElementById('resetJourney').addEventListener('click', () => this.resetJourney());
        document.getElementById('notificationToggle').addEventListener('click', () => this.toggleNotifications());
    }

    // Setup timer callbacks
    setupTimerCallbacks() {
        this.timer.on('onTick', (state) => this.onTimerTick(state));
        this.timer.on('onPhaseComplete', (data) => this.onPhaseComplete(data));
        this.timer.on('onPhaseChange', (state) => this.onPhaseChange(state));
    }

    // Setup game callbacks
    setupGameCallbacks() {
        this.game.on('onStateChange', (state) => this.onGameStateChange(state));
        this.game.on('onVictory', (state) => this.onVictory(state));
        this.game.on('onGameOver', (state) => this.onGameOver(state));
    }

    // Timer tick handler
    onTimerTick(state) {
        // Update timer display
        document.getElementById('timerDisplay').textContent = this.timer.formatTime(state.timeRemaining);

        // Update button states
        document.getElementById('startBtn').disabled = state.isRunning;
        document.getElementById('pauseBtn').disabled = !state.isRunning;
    }

    // Phase complete handler
    onPhaseComplete(data) {
        // Play completion sound
        this.playCompletionSound();

        // Show notification
        this.showNotification(
            data.phase === 'focus' ? 'Focus Session Complete!' : 'Break Time Over!',
            data.phase === 'focus' ?
                `Great work! You've completed ${data.todayPomodoros} pomodoros today.` :
                'Time to get back to work!'
        );

        // If focus completed, progress the game
        if (data.phase === 'focus') {
            const result = this.game.onPomodoroComplete();

            // Show progress message
            this.showProgressMessage(result);
        }

        // Update statistics
        this.updateStatistics();
    }

    // Phase change handler
    onPhaseChange(state) {
        // Update session type display
        const sessionType = document.getElementById('sessionType');
        sessionType.textContent = this.timer.getPhaseDisplayName(state.currentPhase);

        // Update UI theme based on phase
        document.body.className = state.currentPhase === 'focus' ? 'phase-focus' : 'phase-break';

        // Handle game lock
        if (state.currentPhase === 'focus') {
            this.lockGame();
        } else {
            this.unlockGame();
            this.triggerBreakEvent();
        }

        // Update cycle progress
        document.getElementById('cycleProgress').textContent =
            `${this.timer.getCycleProgress()}/4`;
    }

    // Game state change handler
    onGameStateChange(state) {
        this.updateGameUI();
    }

    // Victory handler
    onVictory(state) {
        this.showVictoryScreen();
    }

    // Game over handler
    onGameOver(state) {
        this.showGameOverScreen();
    }

    // Start timer
    startTimer() {
        this.timer.start();
    }

    // Pause timer
    pauseTimer() {
        this.timer.pause();
    }

    // Reset timer
    resetTimer() {
        if (confirm('Reset the current timer?')) {
            this.timer.reset();
        }
    }

    // Skip phase
    skipPhase() {
        if (confirm('Skip to the next phase?')) {
            this.timer.skip();
        }
    }

    // Lock game during focus time
    lockGame() {
        this.gameLocked = true;
        document.body.classList.add('game-locked');

        // Show focus message
        document.getElementById('focusMessage').classList.remove('hidden');
        document.getElementById('eventCard').classList.add('hidden');
        document.getElementById('breakMessage').classList.add('hidden');

        // Update landscape to day mode
        this.updateLandscape('day');
    }

    // Unlock game during break time
    unlockGame() {
        this.gameLocked = false;
        document.body.classList.remove('game-locked');

        // Hide focus message
        document.getElementById('focusMessage').classList.add('hidden');

        // Update landscape to night mode
        this.updateLandscape('night');
    }

    // Trigger event during break
    triggerBreakEvent() {
        // Check if game is won
        if (this.game.state.victoryAchieved) {
            return;
        }

        // Get event
        const event = this.game.getEvent();

        if (event) {
            this.currentEvent = event;
            this.showEvent(event);
        } else {
            // Show generic break message
            document.getElementById('breakMessage').classList.remove('hidden');
        }
    }

    // Show event card
    showEvent(event) {
        const eventCard = document.getElementById('eventCard');
        const eventTitle = document.getElementById('eventTitle');
        const eventDescription = document.getElementById('eventDescription');
        const eventType = document.getElementById('eventType');
        const eventChoices = document.getElementById('eventChoices');

        // Set event details
        eventTitle.textContent = event.title;
        eventDescription.textContent = event.description;
        eventType.textContent = event.type;

        // Clear and populate choices
        eventChoices.innerHTML = '';
        event.choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.addEventListener('click', () => this.handleEventChoice(event, choice));
            eventChoices.appendChild(button);
        });

        // Show event card
        eventCard.classList.remove('hidden');
        document.getElementById('breakMessage').classList.add('hidden');
    }

    // Handle event choice
    handleEventChoice(event, choice) {
        const result = this.game.applyEventOutcome(event.id, choice);

        // Show result
        this.showEventResult(result);

        // Hide event card
        document.getElementById('eventCard').classList.add('hidden');
    }

    // Show event result
    showEventResult(result) {
        const message = result.success ?
            `✅ ${result.message}` :
            `⚠️ ${result.message}`;

        // Show as break message temporarily
        const breakMessage = document.getElementById('breakMessage');
        const breakTitle = breakMessage.querySelector('h3');
        const breakText = breakMessage.querySelector('p');

        breakTitle.textContent = result.success ? '✅ Success!' : '⚠️ Outcome';
        breakText.textContent = result.message;
        breakMessage.classList.remove('hidden');

        // Update game UI
        this.updateGameUI();
    }

    // Show progress message after pomodoro
    showProgressMessage(result) {
        // Could show a toast or temporary message
        console.log(`Journey progress: +${result.milesGained} miles (Total: ${result.totalMiles})`);
    }

    // Update all UI
    updateUI() {
        this.updateGameUI();
        this.updateStatistics();

        // Update timer display
        const state = this.timer.getState();
        document.getElementById('timerDisplay').textContent = this.timer.formatTime(state.timeRemaining);
        document.getElementById('sessionType').textContent = this.timer.getPhaseDisplayName(state.currentPhase);
        document.getElementById('sessionCount').textContent = state.completedPomodoros;
        document.getElementById('todayCount').textContent = state.todayPomodoros;
        document.getElementById('cycleProgress').textContent = `${this.timer.getCycleProgress()}/4`;
    }

    // Update game UI
    updateGameUI() {
        const state = this.game.getState();

        // Update miles and location
        document.getElementById('currentMiles').textContent = state.miles;
        document.getElementById('currentLocation').textContent = state.currentLocation;

        // Update progress bar
        const progressPercentage = this.game.getProgressPercentage();
        document.getElementById('trailProgress').style.width = `${progressPercentage}%`;

        // Update resources
        this.updateResourceBar('health', state.health);
        this.updateResourceBar('supplies', state.supplies);
        this.updateResourceBar('morale', state.morale);
        this.updateResourceBar('wagon', state.wagonCondition);
    }

    // Update resource bar
    updateResourceBar(resource, value) {
        const bar = document.getElementById(`${resource}Bar`);
        const valueDisplay = document.getElementById(`${resource}Value`);

        bar.style.width = `${value}%`;
        valueDisplay.textContent = Math.round(value);
    }

    // Update statistics panel
    updateStatistics() {
        const stats = Storage.loadStatistics() || {
            totalPomodoros: 0,
            totalFocusMinutes: 0
        };

        // Update total pomodoros from timer
        const timerState = this.timer.getState();
        stats.totalPomodoros = Math.max(stats.totalPomodoros, timerState.todayPomodoros);
        stats.totalFocusMinutes = stats.totalPomodoros * 25;

        // Save updated stats
        Storage.saveStatistics(stats);

        // Update display
        const hours = Math.floor(stats.totalFocusMinutes / 60);
        const minutes = stats.totalFocusMinutes % 60;
        document.getElementById('totalFocusTime').textContent = `${hours}h ${minutes}m`;
        document.getElementById('totalPomodoros').textContent = stats.totalPomodoros;

        // Journey started
        const daysSinceStart = this.game.getDaysSinceStart();
        document.getElementById('journeyStart').textContent =
            daysSinceStart === 1 ? 'Today' : `${daysSinceStart} days ago`;
        document.getElementById('daysTraveled').textContent = daysSinceStart;
    }

    // Toggle statistics panel
    toggleStats() {
        const panel = document.getElementById('statsPanel');
        panel.classList.toggle('hidden');
    }

    // Update landscape ASCII art
    updateLandscape(mode) {
        const landscape = document.getElementById('landscape');
        const art = landscape.querySelector('.ascii-art');

        if (mode === 'day') {
            art.innerHTML = `
    ☀️  .  *       *    .   *     .  *
  .    *    .  ☁️    *   .    *    .   *
═══════════════════════════════════════
            `;
        } else {
            art.innerHTML = `
    *  .  *       *    .   *     .  *
  .    *    🌙  .    *   .    *    .   *
═══════════════════════════════════════
            `;
        }
    }

    // Reset journey
    resetJourney() {
        if (confirm('Start a new journey? This will reset all progress!')) {
            this.game.resetGame();
            this.timer.resetSession();
            Storage.clearAll();
            this.updateUI();
            location.reload();
        }
    }

    // Show victory screen
    showVictoryScreen() {
        const eventSection = document.getElementById('eventSection');
        eventSection.innerHTML = `
            <div class="victory-message">
                <h2>🎉 YOU MADE IT TO OREGON! 🎉</h2>
                <p>Congratulations! You've successfully completed your journey from Independence, Missouri to Oregon City!</p>
                <p><strong>Total Distance:</strong> ${this.game.state.miles} miles</p>
                <p><strong>Journey Time:</strong> ${this.game.getDaysSinceStart()} days</p>
                <p><strong>Pomodoros Completed:</strong> ${this.timer.state.todayPomodoros}</p>
                <p><strong>Final Party Status:</strong></p>
                <p>Health: ${Math.round(this.game.state.health)} | Supplies: ${Math.round(this.game.state.supplies)} | Morale: ${Math.round(this.game.state.morale)}</p>
                <button class="btn btn-primary" onclick="location.reload()">Start New Journey</button>
            </div>
        `;
    }

    // Show game over screen
    showGameOverScreen() {
        const eventSection = document.getElementById('eventSection');
        const reason = this.game.state.health <= 0 ? 'Your party succumbed to illness' : 'You ran out of supplies';

        eventSection.innerHTML = `
            <div class="victory-message" style="border-color: var(--health-color);">
                <h2>💀 GAME OVER 💀</h2>
                <p>${reason} after ${this.game.state.miles} miles.</p>
                <p><strong>Distance Traveled:</strong> ${this.game.state.miles} / 2000 miles</p>
                <p><strong>Pomodoros Completed:</strong> ${this.timer.state.todayPomodoros}</p>
                <button class="btn btn-primary" onclick="location.reload()">Try Again</button>
            </div>
        `;
    }

    // Audio and notifications
    playCompletionSound() {
        // Create a simple beep using Web Audio API
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.5);
    }

    checkNotificationPermission() {
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                this.notificationsEnabled = true;
                document.getElementById('notificationToggle').textContent = '🔔 Notifications On';
            }
        }
    }

    async toggleNotifications() {
        if (!('Notification' in window)) {
            alert('Your browser does not support notifications.');
            return;
        }

        if (Notification.permission === 'granted') {
            this.notificationsEnabled = !this.notificationsEnabled;
            document.getElementById('notificationToggle').textContent =
                this.notificationsEnabled ? '🔔 Notifications On' : '🔕 Notifications Off';
        } else if (Notification.permission !== 'denied') {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                this.notificationsEnabled = true;
                document.getElementById('notificationToggle').textContent = '🔔 Notifications On';
            }
        } else {
            alert('Notifications are blocked. Please enable them in your browser settings.');
        }
    }

    showNotification(title, body) {
        if (this.notificationsEnabled && Notification.permission === 'granted') {
            new Notification(title, {
                body: body,
                icon: '🚐',
                tag: 'pomodoro-notification'
            });
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new OregonTrailPomodoroApp();
});
