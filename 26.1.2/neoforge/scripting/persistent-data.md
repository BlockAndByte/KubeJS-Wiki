---
title: Persistent data
topic_id: core.scripting.persistent-data
kind: concept
folders:
  - server_scripts
examples:
  - core.scripting.persistent-data.example
section: Scripting basics
related:
  - core.planned.server-restart-data
  - core.server.entity-persistent
---

Give a player one diamond hoe on their first login after the script is installed. This includes returning players who have no reward flag yet. The script records the flag before it attempts to give the hoe.

Save this script as `kubejs/server_scripts/first-visit-reward.js`. Start the server or reopen the world, then join it. If you add it while connected, run `/reload` and leave and rejoin to trigger the login event.

## Syntax

`PlayerEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedIn` fires. |

`event.player.give(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `'minecraft:diamond_hoe'` | Item stack to use. |

Receives the login event for the player who joined.

`event.player.give('minecraft:diamond_hoe')` Give the player one diamond hoe.

## Example

```javascript
// Give each player a first-visit reward when their flag is absent.
PlayerEvents.loggedIn(event => {
	// Read the persistent data attached to this player.
	const data = event.player.persistentData
	// Key, fallback.
	if (!data.getBooleanOr('example_received_hoe', false)) {
		// Record that this player has received the reward.
		// Key, value.
		data.putBoolean('example_received_hoe', true)
		// Give the player one diamond hoe.
		event.player.give('minecraft:diamond_hoe')
		// Explain the new item in the player's chat.
		event.player.tell('You received your first-visit diamond hoe!')
	}
})
```

## What it does

When `example_received_hoe` is missing or false, the player receives a diamond hoe and the chat message `You received your first-visit diamond hoe!`. The script writes the flag to that player's persistent data before granting the reward.

On another login event for the same player, a true flag skips the reward and its message. The check belongs to each player's data rather than one global variable shared by everyone.

## Read the flag

`getBooleanOr('example_received_hoe', false)` supplies false when no boolean value is available for the key. `putBoolean('example_received_hoe', true)` records that this reward was granted.

The focused check exercised a first login, a repeated login, and a login after saving and loading the player's data into a fresh player object. The last two logins skipped the reward. Player death and a full server restart remain separate cases.

## Related tasks

- [Send a greeting on login](../get-started/first-script.md)
- [Read persistent entity data](../server/data/persistent-data/entity-persistent.md)
- [Use a global item in a recipe modification](global.md)
