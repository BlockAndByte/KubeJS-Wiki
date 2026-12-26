---
title: "Change a stage through a player event"
topic_id: core.server.event-stage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.event-stage.example1
---

Save this in `kubejs/server_scripts/event-stage.js`. Start the server.

## Syntax

`PlayerEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedIn` fires. |

`event.hasGameStage(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'harvest'` | Stage whose presence is checked for the player. |

Receives the login event for the player who joined.

`event.hasGameStage('harvest')` Read the original stage membership.

## Example

```javascript
// Handle player login.
PlayerEvents.loggedIn(event=>{
	// Read the original stage membership.
	const before=event.hasGameStage('harvest')
	// Grant the harvest stage.
	event.addGameStage('harvest')
	// Check membership after granting it.
	const during=event.hasGameStage('harvest')
	// Remove the temporary stage.
	event.removeGameStage('harvest')
})
```

## What it does

The harvest stage started absent, was present after adding it and was absent again after removal.
