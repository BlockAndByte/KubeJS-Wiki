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

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

With Apothic Attributes installed, change the multiplier for player attacks against pigs. This handler also runs when the original hit was ordinary.

## Syntax

`ApothEvents.criticalStrike(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ApothEvents.criticalStrike` fires. |

In `ApothEvents.criticalStrike`, check the attacker and target first. Set `event.critMultiplier` to 2 and `event.sendParticles` to false for the selected hits.

## Example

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

With attack damage set to 2 and critical chance set to 0, the callback still ran. The pig lost 4 health and the cow lost 2. At critical chance 1 the pig still lost 4, while the cow lost 3 from the normal 1.5 multiplier.

For triple damage with a particle request, use `event.critMultiplier = 3` and `event.sendParticles = true` inside the same condition. The pig lost 6 health and the event reported the particle flag as true. Later effects such as a successful dodge can still prevent damage.
