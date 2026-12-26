---
title: "Give experience levels"
topic_id: core.server.experience
kind: guide
folders:
  - server_scripts
examples:
  - core.server.experience.example1
---

Save this in `kubejs/server_scripts/experience.js` and join the world after the server loads the script.

## Syntax

`player.addXPLevels(levels)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `levels` | `2` | Number of experience levels to add. |

`player.addXPLevels(levels)` adds levels each time the player joins. Use this example only if you want the reward on every login.

## Example

```javascript
// Give experience levels.
PlayerEvents.loggedIn(event => {
	// Use the player who joined.
	const player = event.player
	// Remember the level before giving the reward.
	const before = player.experienceLevel
	player.addXPLevels(2)
	console.info('Levels gained: ' + (player.experienceLevel - before))
})
```

## What it does

The player gained two levels.
