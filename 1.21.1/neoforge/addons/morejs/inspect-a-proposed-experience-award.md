---
title: "Inspect a proposed experience award"
topic_id: addon.morejs.inspect-a-proposed-experience-award
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.inspect-a-proposed-experience-award.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_inspect-a-proposed-experience-award.js`. Restart Minecraft.

## Syntax

`new Award(player, points)` creates a MoreJS experience event object. `amount` reads the proposed award.

## Example

```javascript
// Check a proposed experience award without changing the player's XP.
PlayerEvents.loggedIn(event => {
	// Load the experience event class from MoreJS.
	const Award = Java.loadClass('com.almostreliable.morejs.features.misc.ExperiencePlayerEventJS')
	// Supply the player and an award of four points.
	const sample = new Award(event.player, 4)
	console.info('Proposed XP: ' + sample.amount)
})
```

## What it does

The object held four points. Reading it left the player’s experience unchanged.
