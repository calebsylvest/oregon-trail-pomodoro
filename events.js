// Oregon Trail Events System
const TrailEvents = {
    // Event categories
    events: {
        // River crossing events
        rivers: [
            {
                id: 'big_blue_river',
                title: 'Big Blue River Crossing',
                description: 'You\'ve reached the Big Blue River. The waters are swift but not too deep. How will you cross?',
                type: 'RIVER',
                choices: [
                    {
                        text: 'Ford the river (risky but free)',
                        outcome: {
                            success: { miles: 15, supplies: -5, message: 'You successfully ford the river! Everyone is soaked but safe.' },
                            failure: { health: -20, supplies: -15, wagonCondition: -10, message: 'The current is stronger than expected! You lose supplies and take damage.' }
                        },
                        successChance: 0.7
                    },
                    {
                        text: 'Caulk the wagon and float (moderate risk)',
                        outcome: {
                            success: { miles: 15, supplies: -3, message: 'Your wagon floats across like a boat! Clever thinking.' },
                            failure: { health: -10, supplies: -20, wagonCondition: -15, message: 'Water seeps in! You lose supplies and the wagon takes damage.' }
                        },
                        successChance: 0.8
                    },
                    {
                        text: 'Take the ferry (safe but costs supplies)',
                        outcome: {
                            success: { miles: 15, supplies: -20, morale: 5, message: 'A safe crossing! The ferry gets everyone across without incident.' },
                            failure: { miles: 15, supplies: -20, message: 'You wait for the ferry and cross safely.' }
                        },
                        successChance: 1.0
                    },
                    {
                        text: 'Wait for better conditions',
                        outcome: {
                            success: { morale: -5, message: 'You camp by the river, waiting for the waters to calm. No progress today.' },
                            failure: { morale: -5, message: 'You camp by the river, waiting for the waters to calm. No progress today.' }
                        },
                        successChance: 1.0
                    }
                ]
            },
            {
                id: 'snake_river',
                title: 'Snake River',
                description: 'The Snake River rushes before you. The crossing looks treacherous.',
                type: 'RIVER',
                choices: [
                    {
                        text: 'Ford the river (very risky)',
                        outcome: {
                            success: { miles: 20, supplies: -5, message: 'Against the odds, you make it across!' },
                            failure: { health: -30, supplies: -25, wagonCondition: -20, message: 'Disaster! The current sweeps you downstream. Heavy losses.' }
                        },
                        successChance: 0.5
                    },
                    {
                        text: 'Search for a safer crossing (costs time)',
                        outcome: {
                            success: { miles: 10, morale: -3, message: 'You find a shallower spot upriver and cross safely.' },
                            failure: { miles: 10, morale: -3, message: 'After searching, you find a better spot and cross without incident.' }
                        },
                        successChance: 1.0
                    }
                ]
            }
        ],

        // Hunting events
        hunting: [
            {
                id: 'buffalo_herd',
                title: 'Buffalo Spotted!',
                description: 'A herd of buffalo grazes in the distance. Fresh meat would boost morale and supplies.',
                type: 'HUNTING',
                choices: [
                    {
                        text: 'Go hunting (use your break time)',
                        outcome: {
                            success: { supplies: 30, morale: 10, message: 'Excellent shot! You harvest plenty of meat for the journey.' },
                            failure: { supplies: 5, morale: -5, message: 'You only manage to bag a small amount of meat. Better than nothing.' }
                        },
                        successChance: 0.6
                    },
                    {
                        text: 'Keep moving',
                        outcome: {
                            success: { miles: 5, message: 'You press onward, making good progress.' },
                            failure: { miles: 5, message: 'You continue on the trail.' }
                        },
                        successChance: 1.0
                    }
                ]
            },
            {
                id: 'deer_sighting',
                title: 'Deer in the Woods',
                description: 'You spot deer near the trail. A quick hunt could provide fresh provisions.',
                type: 'HUNTING',
                choices: [
                    {
                        text: 'Hunt the deer',
                        outcome: {
                            success: { supplies: 15, morale: 5, message: 'You successfully hunt a deer! Fresh venison tonight.' },
                            failure: { morale: -3, message: 'The deer escapes. No luck this time.' }
                        },
                        successChance: 0.7
                    },
                    {
                        text: 'Save your energy',
                        outcome: {
                            success: { health: 3, message: 'You rest and conserve your strength.' },
                            failure: { health: 3, message: 'You rest and conserve your strength.' }
                        },
                        successChance: 1.0
                    }
                ]
            }
        ],

        // Trading posts
        trading: [
            {
                id: 'fort_kearny',
                title: 'Fort Kearny Trading Post',
                description: 'You\'ve reached Fort Kearny! A trading post offers supplies, but at a cost.',
                type: 'TRADING',
                choices: [
                    {
                        text: 'Buy supplies (costs 10 miles worth of progress)',
                        outcome: {
                            success: { supplies: 40, miles: -10, message: 'You trade some time for supplies. The wagon is well-stocked!' },
                            failure: { supplies: 40, miles: -10, message: 'You purchase supplies for the journey ahead.' }
                        },
                        successChance: 1.0
                    },
                    {
                        text: 'Repair wagon (costs 5 miles worth of progress)',
                        outcome: {
                            success: { wagonCondition: 30, miles: -5, message: 'The blacksmith repairs your wagon. It\'s good as new!' },
                            failure: { wagonCondition: 30, miles: -5, message: 'Your wagon is repaired and ready to roll.' }
                        },
                        successChance: 1.0
                    },
                    {
                        text: 'Just rest and continue',
                        outcome: {
                            success: { health: 5, morale: 5, message: 'A brief rest at the fort revitalizes everyone.' },
                            failure: { health: 5, morale: 5, message: 'You rest at the fort before continuing.' }
                        },
                        successChance: 1.0
                    }
                ]
            },
            {
                id: 'traveling_merchant',
                title: 'Traveling Merchant',
                description: 'A merchant wagon approaches. He offers trade goods.',
                type: 'TRADING',
                choices: [
                    {
                        text: 'Trade for medicine (costs supplies)',
                        outcome: {
                            success: { health: 20, supplies: -15, message: 'You trade for medicine. Everyone feels healthier!' },
                            failure: { health: 20, supplies: -15, message: 'The medicine helps restore your party\'s health.' }
                        },
                        successChance: 1.0
                    },
                    {
                        text: 'Decline and move on',
                        outcome: {
                            success: { miles: 5, message: 'You politely decline and continue westward.' },
                            failure: { miles: 5, message: 'You continue on your journey.' }
                        },
                        successChance: 1.0
                    }
                ]
            }
        ],

        // Weather events
        weather: [
            {
                id: 'heavy_rain',
                title: 'Heavy Rainstorm',
                description: 'Dark clouds gather and rain begins to pour. The trail turns to mud.',
                type: 'WEATHER',
                choices: [
                    {
                        text: 'Push through the rain',
                        outcome: {
                            success: { miles: 5, wagonCondition: -10, morale: -5, message: 'You slog through the mud. Progress is slow and exhausting.' },
                            failure: { wagonCondition: -15, morale: -10, health: -5, message: 'The rain is relentless. Everyone is soaked and miserable.' }
                        },
                        successChance: 0.6
                    },
                    {
                        text: 'Wait out the storm',
                        outcome: {
                            success: { morale: 3, message: 'You camp and wait. The rain passes and spirits are good.' },
                            failure: { morale: 3, message: 'You wait for the weather to clear.' }
                        },
                        successChance: 1.0
                    }
                ]
            },
            {
                id: 'extreme_heat',
                title: 'Scorching Heat',
                description: 'The sun beats down mercilessly. Water supplies are running low.',
                type: 'WEATHER',
                choices: [
                    {
                        text: 'Travel at night to avoid heat',
                        outcome: {
                            success: { miles: 10, health: 5, message: 'Smart thinking! Night travel keeps everyone cool.' },
                            failure: { miles: 5, health: -5, message: 'Navigation is difficult at night, but you avoid the worst heat.' }
                        },
                        successChance: 0.7
                    },
                    {
                        text: 'Rest during the day',
                        outcome: {
                            success: { health: 3, morale: 3, message: 'You rest in the shade. Everyone recovers from the heat.' },
                            failure: { health: 3, morale: 3, message: 'A day of rest helps everyone recuperate.' }
                        },
                        successChance: 1.0
                    }
                ]
            }
        ],

        // Health events
        health: [
            {
                id: 'dysentery',
                title: 'Illness in Camp',
                description: 'Someone in your party has fallen ill with dysentery. They need rest to recover.',
                type: 'HEALTH',
                choices: [
                    {
                        text: 'Rest for recovery (skip next pomodoro)',
                        outcome: {
                            success: { health: 15, morale: 5, skipNext: true, message: 'With rest and care, the patient recovers. The party\'s spirits lift.' },
                            failure: { health: 15, morale: 5, skipNext: true, message: 'Rest helps. The illness passes with time.' }
                        },
                        successChance: 1.0
                    },
                    {
                        text: 'Push on (risky)',
                        outcome: {
                            success: { miles: 10, health: -5, morale: -10, message: 'You continue, but the sick party member struggles. Morale suffers.' },
                            failure: { health: -20, morale: -15, message: 'The illness worsens from exertion. This was a mistake.' }
                        },
                        successChance: 0.4
                    }
                ]
            },
            {
                id: 'injury',
                title: 'Wagon Accident',
                description: 'Someone injured their leg while fixing the wagon. They need medical attention.',
                type: 'HEALTH',
                choices: [
                    {
                        text: 'Stop and treat the injury',
                        outcome: {
                            success: { health: 10, supplies: -5, message: 'You treat the injury with medicine. They\'ll recover fully.' },
                            failure: { health: 10, supplies: -5, message: 'With basic care, the injury begins to heal.' }
                        },
                        successChance: 1.0
                    },
                    {
                        text: 'Ignore it and continue',
                        outcome: {
                            success: { miles: 10, health: -15, morale: -10, message: 'The untreated injury worsens. This causes problems later.' },
                            failure: { miles: 10, health: -15, morale: -10, message: 'Ignoring the injury was a poor choice. Health and morale drop.' }
                        },
                        successChance: 1.0
                    }
                ]
            }
        ],

        // Random encounters
        encounters: [
            {
                id: 'friendly_travelers',
                title: 'Fellow Travelers',
                description: 'Another wagon train camps nearby. They offer to share information about the trail ahead.',
                type: 'ENCOUNTER',
                choices: [
                    {
                        text: 'Share a meal and stories',
                        outcome: {
                            success: { morale: 15, supplies: -10, message: 'A wonderful evening! You share food and gain valuable trail advice.' },
                            failure: { morale: 15, supplies: -10, message: 'Good company and shared stories lift everyone\'s spirits.' }
                        },
                        successChance: 1.0
                    },
                    {
                        text: 'Keep to yourselves',
                        outcome: {
                            success: { message: 'You camp separately and rest for tomorrow.' },
                            failure: { message: 'You keep your distance and continue your journey.' }
                        },
                        successChance: 1.0
                    }
                ]
            },
            {
                id: 'abandoned_wagon',
                title: 'Abandoned Wagon',
                description: 'You find an abandoned wagon on the trail. Some supplies remain inside.',
                type: 'ENCOUNTER',
                choices: [
                    {
                        text: 'Salvage useful supplies',
                        outcome: {
                            success: { supplies: 20, wagonCondition: 10, message: 'You find food, spare parts, and other useful items!' },
                            failure: { supplies: 20, wagonCondition: 10, message: 'The abandoned supplies prove valuable for your journey.' }
                        },
                        successChance: 1.0
                    },
                    {
                        text: 'Leave it be (respect the owner)',
                        outcome: {
                            success: { morale: 5, message: 'You honor the wagon\'s owners and move on. It feels right.' },
                            failure: { morale: 5, message: 'You continue without taking anything.' }
                        },
                        successChance: 1.0
                    }
                ]
            }
        ],

        // Landmarks
        landmarks: [
            {
                id: 'chimney_rock',
                title: 'Chimney Rock!',
                description: 'You\'ve reached the famous Chimney Rock! This towering landmark means you\'re making real progress.',
                type: 'LANDMARK',
                choices: [
                    {
                        text: 'Celebrate and rest',
                        outcome: {
                            success: { morale: 20, health: 10, message: 'The party celebrates this milestone! Spirits are high and everyone is energized.' },
                            failure: { morale: 20, health: 10, message: 'Reaching Chimney Rock boosts everyone\'s mood!' }
                        },
                        successChance: 1.0
                    }
                ]
            },
            {
                id: 'independence_rock',
                title: 'Independence Rock',
                description: 'You\'ve reached Independence Rock by July! You\'re making excellent time.',
                type: 'LANDMARK',
                choices: [
                    {
                        text: 'Carve your names and celebrate',
                        outcome: {
                            success: { morale: 25, health: 10, message: 'You carve your names among the thousands of travelers before you. Morale soars!' },
                            failure: { morale: 25, health: 10, message: 'Reaching this landmark on schedule is a great achievement!' }
                        },
                        successChance: 1.0
                    }
                ]
            }
        ]
    },

    // Get random event by category
    getRandomEvent(category) {
        const categoryEvents = this.events[category];
        if (!categoryEvents || categoryEvents.length === 0) return null;
        return categoryEvents[Math.floor(Math.random() * categoryEvents.length)];
    },

    // Get any random event
    getAnyRandomEvent() {
        const categories = Object.keys(this.events);
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        return this.getRandomEvent(randomCategory);
    },

    // Get event appropriate for game state
    getContextualEvent(gameState) {
        // Landmarks at specific mile markers
        if (gameState.miles >= 600 && gameState.miles < 620 && !gameState.eventsHistory.includes('chimney_rock')) {
            return this.events.landmarks.find(e => e.id === 'chimney_rock');
        }
        if (gameState.miles >= 900 && gameState.miles < 920 && !gameState.eventsHistory.includes('independence_rock')) {
            return this.events.landmarks.find(e => e.id === 'independence_rock');
        }

        // Health events if health is low
        if (gameState.health < 40 && Math.random() < 0.3) {
            return this.getRandomEvent('health');
        }

        // Trading events if supplies are low
        if (gameState.supplies < 30 && Math.random() < 0.4) {
            return this.getRandomEvent('trading');
        }

        // River crossings at specific points
        if (gameState.miles >= 200 && gameState.miles < 220 && !gameState.eventsHistory.includes('big_blue_river')) {
            return this.events.rivers.find(e => e.id === 'big_blue_river');
        }
        if (gameState.miles >= 1400 && gameState.miles < 1420 && !gameState.eventsHistory.includes('snake_river')) {
            return this.events.rivers.find(e => e.id === 'snake_river');
        }

        // Otherwise, weighted random
        const rand = Math.random();
        if (rand < 0.3) return this.getRandomEvent('weather');
        if (rand < 0.5) return this.getRandomEvent('hunting');
        if (rand < 0.7) return this.getRandomEvent('encounters');
        if (rand < 0.85) return this.getRandomEvent('trading');
        return this.getRandomEvent('rivers');
    }
};
