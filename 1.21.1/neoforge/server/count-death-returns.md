---
title: "Count respawns after death"
topic_id: core.server.count-death-returns
kind: guide
folders:
  - server_scripts
examples:
  - core.server.count-death-returns.example1
---

Save this in `kubejs/server_scripts/count-death-returns.js`. Restart Minecraft and open a world.

## Syntax

`PlayerEvents.cloned(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.cloned` fires. |

The callback runs on the replacement player. `event.keepData` is true for the non-death clone in this check.

## Example

```javascript
// Count player clones caused by death.
PlayerEvents.cloned(event => {
	if (event.keepData) return

	// Read the new player's saved data.
	const data = event.player.persistentData
	// Store the counter under deathReturns and increase it by one.
	data.putInt('deathReturns', data.getInt('deathReturns') + 1)
})
```

## What it does

The first death sets `deathReturns` to 1. A player with a count of 4 returns with 5. A non-death clone keeps 4.

The check passed both kinds of clone event to the server handler with a separate replacement player. The script reads the counter from the replacement player's persistent data. It does not change inventory rules.
