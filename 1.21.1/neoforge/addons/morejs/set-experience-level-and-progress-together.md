---
title: "Set experience level and progress together"
topic_id: addon.morejs.set-experience-level-and-progress-together
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.set-experience-level-and-progress-together.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_set-experience-level-and-progress-together.js`. Restart Minecraft.

## Syntax

`experienceLevel` holds completed levels, `experienceProgress` is the fractional bar and `totalExperience` counts points. Set `amount` to zero to prevent the original award from being added afterward.

## Example

```javascript
// Replace a new player's first four-point award with two full levels.
MoreJS.playerXpChange(event => {
	if (event.amount != 4 || event.totalExperience != 0 || event.experienceLevel != 0) return
	event.amount = 0
	event.experienceLevel = 2
	event.experienceProgress = 0
	event.totalExperience = 16
})
```

## What it does

A player starting at zero received a four-point award. The event left the player at level two with 16 total points and an empty progress bar.
