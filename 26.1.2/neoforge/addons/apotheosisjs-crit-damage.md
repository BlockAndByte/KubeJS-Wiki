---
title: Set the critical multiplier against pigs
topic_id: addon.apotheosisjs.apotheosisjs-crit-damage
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-crit-damage.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

With Apothic Attributes installed, change the multiplier for player attacks against pigs. This handler also runs when the original hit was ordinary.

```javascript
// Apply double damage at the critical-strike stage.
ApothEvents.criticalStrike(event => {
	if (event.attacker.player && event.target.type === 'minecraft:pig') {
		// Use a fixed multiplier and suppress the critical particle request.
		event.critMultiplier = 2
		event.sendParticles = false
	}
})
```

## What it does

A two-point player hit took four health points from the test pig. The same hit on a cow took two. Later effects such as a successful dodge can still prevent damage.
