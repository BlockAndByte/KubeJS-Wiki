---
title: "Grant a player a stage"
topic_id: core.server.add-stage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-stage.example1
---

Save this in `kubejs/server_scripts/add-stage.js` and join the world after the server loads the script.

## Syntax

`player.stages.add(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'mining'` | Name used to identify the entry. |

`player.stages.has(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'mining'` | Name used to identify the entry. |

`player.stages.add(name)` grants a stage. `has(name)` checks membership.

## Example

```javascript
// Grant a player a stage.
PlayerEvents.loggedIn(event => {
	// Use the player who joined.
	const player = event.player
	player.stages.add('mining')
	console.info('Mining stage: ' + player.stages.has('mining'))
})
```

## What it does

The player had the mining stage after joining.
