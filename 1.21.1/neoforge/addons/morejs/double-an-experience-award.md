---
title: "Double an experience award"
topic_id: addon.morejs.double-an-experience-award
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.double-an-experience-award.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_double-an-experience-award.js`. Restart Minecraft.

## Syntax

`event.willLevelUp()`

`amount` is the pending change in points. `willLevelUp()` checks whether that change is enough to advance a level.

## Example

```javascript
// Double the points in a positive experience award.
MoreJS.playerXpChange(event => {
	if (event.amount <= 0) return
	// Confirm that the award belongs to this player.
	const player = event.player
	if (event.entity != player || event.level != player.level || !event.registries || !event.server) return
	// Record the player's level and progress before applying the award.
	const before = [event.experienceLevel, event.totalExperience, event.experienceProgress]
	console.info('Before award: ' + before.join('/'))
	console.info('Needed: ' + event.xpNeededForNextLevel + '/' + event.remainingExperience)
	event.amount *= 2
	console.info('Will level up: ' + event.willLevelUp())
})
```

## What it does

A new player who received four points ended with eight total points and reached level one.
