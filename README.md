# 🚐 Oregon Trail Pomodoro

A productivity app that gamifies the Pomodoro Technique using classic Oregon Trail mechanics. Focus your way from Independence, Missouri to Oregon City while managing resources, making decisions, and overcoming challenges on the frontier.

## 🎮 What is This?

Oregon Trail Pomodoro combines two beloved classics:
- **The Pomodoro Technique**: 25-minute focused work sessions followed by breaks
- **Oregon Trail**: The iconic 1970s educational game about westward expansion

Every completed focus session moves your wagon train closer to Oregon. During breaks, you'll encounter events like river crossings, buffalo hunts, trading posts, and more. Make smart decisions to keep your party healthy, supplied, and moving forward!

## ✨ Features

### Pomodoro Timer
- **25-minute focus sessions** followed by 5-minute breaks
- **15-minute long break** after every 4 pomodoros
- **Audio notifications** when sessions complete
- **Browser notifications** (optional, with permission)
- **Session tracking**: See today's completed pomodoros and total focus time
- **Persistent state**: Your progress is saved automatically

### Oregon Trail Game Mechanics
- **2,000-mile journey** from Independence, MO to Oregon City
- **Resource management**: Track health, supplies, morale, and wagon condition
- **Progress system**: Gain ~15 miles per completed pomodoro
- **Historic locations**: Pass through famous landmarks like Chimney Rock, Fort Kearny, and Independence Rock
- **Victory condition**: Reach Oregon City with your party intact

### Game-Lock Focus Protection
- **Focus time is sacred**: All game interactions are disabled during 25-minute work sessions
- **Break time unlocks gameplay**: Make decisions, encounter events, and manage resources only during breaks
- **Visual indicators**: Clear distinction between focus mode and break mode
- **Motivational messaging**: Encouragement to stay focused during work sessions

### Dynamic Events (20+ Unique Scenarios)
Events appear during break periods based on your progress and current state:

**River Crossings**
- Big Blue River, Snake River
- Choose: ford, caulk and float, take ferry, or wait
- Each choice has different risks and rewards

**Hunting Opportunities**
- Buffalo herds, deer sightings
- Risk vs. reward: spend break time hunting for supplies

**Trading Posts**
- Fort Kearny, traveling merchants
- Trade progress for supplies, repairs, or medicine

**Weather Events**
- Heavy rainstorms, scorching heat
- Adapt your strategy or face consequences

**Health Challenges**
- Dysentery, injuries, illness
- Decide whether to rest or push onward

**Random Encounters**
- Fellow travelers, abandoned wagons
- Make moral and strategic choices

**Landmarks**
- Chimney Rock, Independence Rock
- Celebrate milestones and boost morale

### Beautiful Retro Design
- **Green monospace terminal aesthetic** inspired by classic Oregon Trail
- **ASCII art landscape** that changes between day (focus) and night (break)
- **Emoji-based resources**: ❤️ Health, 🍖 Supplies, 😊 Morale, 🛞 Wagon
- **Animated wagon** that bounces along your progress bar
- **Responsive layout** works on desktop and tablet

## 🚀 How to Use

### Quick Start
1. **Open `index.html`** in your web browser, or
2. **Run a local server**:
   ```bash
   python3 -m http.server 8000
   # Then visit http://localhost:8000
   ```
3. **Click "Start Journey"** to begin your first pomodoro
4. **Focus for 25 minutes** while your wagon travels westward
5. **Take breaks** to encounter events and make decisions
6. **Reach Oregon City** at 2,000 miles to win!

### Game Flow
1. **Focus Session (25 min)**
   - Work on your tasks
   - Game interactions are locked
   - Your wagon advances automatically
   - Supplies drain gradually

2. **Break (5 or 15 min)**
   - Rest from work
   - Game unlocks
   - Events appear with choices
   - Make decisions that affect resources
   - View statistics and progress

3. **Repeat**
   - Complete 4 pomodoros
   - Take a long break (15 min)
   - Continue until you reach Oregon!

### Tips for Success
- **Balance is key**: Don't let any resource drop too low
- **Rest when needed**: Sometimes skipping progress to recover is wise
- **Trade strategically**: Use trading posts when supplies are low
- **Hunt during breaks**: Free supplies if you're lucky
- **Watch for landmarks**: They provide morale boosts
- **Plan long-term**: You need ~134 pomodoros to reach Oregon at 15 miles each

### Controls
- **Start Journey / Resume**: Begin or continue the timer
- **Pause**: Stop the timer temporarily
- **Reset**: Reset current phase to full time
- **Skip Phase**: Jump to next phase (focus → break → focus)
- **📊 Toggle Statistics**: Show/hide detailed stats
- **Start New Journey**: Reset all progress and begin again
- **🔔 Enable Notifications**: Toggle browser notifications

## 📊 Statistics Tracked
- **Today's Pomodoros**: Count of focus sessions completed today
- **Session Count**: Pomodoros in current work session
- **Total Pomodoros**: All-time completion count
- **Total Focus Time**: Cumulative hours of focused work
- **Journey Progress**: Miles traveled, current location
- **Days Traveled**: Real-world days since journey started
- **Resource Status**: Health, supplies, morale, wagon condition

## 🎯 Game Strategy

### Resource Management
- **Health (❤️)**: Depleted by illness, injuries, poor decisions. Rest to recover.
- **Supplies (🍖)**: Drains 2 points per pomodoro. Refill via hunting or trading.
- **Morale (😊)**: Affected by events and conditions. High morale = happy journey.
- **Wagon (🛞)**: Damaged by rough crossings and weather. Repair at forts.

### Critical Warnings
- **Health < 20**: Party is severely ill - rest immediately!
- **Supplies < 20**: Running out - hunt or trade ASAP
- **Game Over**: Occurs if health or supplies hit zero

### Event Decision Tips
- **River Crossings**: Ferry is safest but expensive. Ford is risky but free.
- **Hunting**: Good odds (60-70% success) for extra supplies
- **Trading**: Worth it when resources are critical
- **Weather**: Usually better to wait out storms than push through
- **Health Events**: Always rest when someone is ill
- **Landmarks**: Always celebrate - free morale boost!

## 🛠 Technical Details

### Architecture
- **Pure vanilla JavaScript** - No frameworks required
- **Modular design** - Separate files for timer, game, events, storage
- **LocalStorage persistence** - All progress automatically saved
- **Web Audio API** - Programmatically generated completion sounds
- **Notification API** - Optional browser notifications

### File Structure
```
oregon-trail-pomodoro/
├── index.html          # Main HTML structure
├── styles.css          # All styling and visual design
├── storage.js          # LocalStorage utilities
├── timer-logic.js      # Pomodoro timer engine (PomodoroTimer class)
├── game-logic.js       # Oregon Trail mechanics (OregonTrailGame class)
├── events.js           # Event definitions and system (TrailEvents object)
├── app.js              # Main application controller
└── README.md           # This file
```

### Data Models

**Timer State** (localStorage: `oregonTrail_timerState`)
```javascript
{
    currentPhase: 'focus' | 'shortBreak' | 'longBreak',
    timeRemaining: number,  // seconds
    isRunning: boolean,
    completedPomodoros: number,  // session count
    cycleCount: number,          // 0-3 position in cycle
    todayPomodoros: number,      // daily total
    lastUpdate: ISO timestamp
}
```

**Game State** (localStorage: `oregonTrail_gameState`)
```javascript
{
    miles: number,              // 0-2000
    health: number,             // 0-100
    supplies: number,           // 0-100
    morale: number,             // 0-100
    wagonCondition: number,     // 0-100
    currentLocation: string,
    eventsHistory: string[],    // completed event IDs
    journeyStartDate: ISO timestamp,
    lastEventMiles: number,
    victoryAchieved: boolean
}
```

**Statistics** (localStorage: `oregonTrail_statistics`)
```javascript
{
    totalPomodoros: number,
    totalFocusMinutes: number
}
```

### Browser Compatibility
- **Modern browsers** (Chrome, Firefox, Safari, Edge)
- **Requires**: ES6 support, localStorage, Web Audio API
- **Optional**: Notification API (for desktop notifications)

### Offline Support
Works completely offline after initial load - no external dependencies or API calls.

## 🎨 Design Philosophy

### Focus-First Approach
The primary goal is **productivity**, not gaming. The game elements are designed to:
- Encourage completion of pomodoros
- Make breaks feel rewarding
- Provide variety and unpredictability
- Never distract during focus time

### Authentic Oregon Trail Feel
- Classic green terminal aesthetic
- ASCII art and text-based presentation
- Event-driven narrative gameplay
- Resource management challenges
- Historic locations and scenarios
- Same sense of adventure and consequence

### Accessibility
- High-contrast color scheme
- Large, readable text
- Clear visual state indicators
- Keyboard-accessible controls (buttons)
- Informative ARIA labels

## 🔮 Future Enhancement Ideas

### Features to Consider
- **Custom timer lengths**: Adjustable focus/break durations
- **Sound options**: Multiple completion sound choices
- **Difficulty modes**: Easy (more supplies), Normal, Hard (more events)
- **Multiple trails**: California Trail, Santa Fe Trail routes
- **Character customization**: Name your party members
- **Journal/log**: Record of events and decisions
- **Achievements**: Badges for milestones
- **Data visualization**: Charts of productivity over time
- **Export progress**: Save/load journey files
- **Dark/light themes**: Additional color schemes
- **Mobile optimization**: Touch-friendly controls
- **Mini-games**: More interactive hunting, etc.

### Technical Improvements
- **Service Worker**: Full offline PWA support
- **Settings panel**: Customization options
- **Multiple save slots**: Different journey profiles
- **Data export**: CSV/JSON download of statistics
- **Accessibility audit**: Full WCAG compliance
- **Unit tests**: Test coverage for game logic

## 📝 Development Notes

### Built With
- **HTML5**: Semantic markup
- **CSS3**: Custom properties, grid, flexbox, animations
- **JavaScript (ES6+)**: Classes, modules, async/await
- **Web APIs**: LocalStorage, Web Audio, Notifications

### Code Quality
- **Clean separation of concerns**: Timer, game, events, UI, storage
- **Commented code**: Explanations for complex logic
- **Consistent naming**: Clear variable and function names
- **Error handling**: Try/catch for localStorage operations
- **Defensive programming**: Null checks, value clamping

### Testing Recommendations
To test the app thoroughly:
1. Complete at least 2 full pomodoro cycles
2. Refresh browser to verify localStorage persistence
3. Try different event choices and observe outcomes
4. Let resources drop low to trigger warnings
5. Verify game-lock during focus sessions
6. Test victory condition (or adjust miles for testing)
7. Test notification permissions (enable/disable)

### Known Limitations
- **No user accounts**: Everything is local to one browser
- **No cross-device sync**: Progress doesn't transfer between devices
- **Daily stats reset**: New day resets today's count (by design)
- **No pause between phases**: Timer auto-advances (request on skip)
- **Simple RNG**: Event outcomes use basic Math.random()

## 🤝 Contributing

This is a standalone project, but ideas for improvement are welcome:
- **Bug reports**: Describe issue, steps to reproduce
- **Feature ideas**: Explain use case and benefit
- **Code improvements**: Suggest refactoring or optimizations

## 📜 License

This project is open source and free to use, modify, and distribute.

## 🙏 Acknowledgments

- **Francesco Cirillo**: Creator of the Pomodoro Technique
- **MECC (Minnesota Educational Computing Consortium)**: Original Oregon Trail creators
- **Classic terminal aesthetics**: Inspiration for the visual design

## 🎯 Final Thoughts

Oregon Trail Pomodoro proves that productivity tools don't have to be boring. By combining time-tested focus techniques with nostalgic gameplay, we create something that's both **useful and enjoyable**.

Remember: The goal is to **reach Oregon** by **completing real work**. Every pomodoro you finish is a mile conquered on the trail. Safe travels, and happy focusing! 🚐

---

**Ready to begin?** Open `index.html` and start your journey west!
