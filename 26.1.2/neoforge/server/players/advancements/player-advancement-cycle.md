---
title: Grant and revoke an advancement
topic_id: core.server.player-advancement-cycle
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-advancement-cycle.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

**Use a disposable test world.** This grants and revokes Stone Age if it is incomplete. Right-click purple concrete with your main hand. Read the result in the server log.

## Syntax

`player.unlockAdvancement(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the advancement or milestone. |

`player.revokeAdvancement(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the advancement or milestone. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:purple_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.unlockAdvancement(id)` grants the advancement. Check the result before calling `player.revokeAdvancement(id)`.

## Example

```javascript
// Match minecraft:purple_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:purple_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the identifier for reuse below.
	const id = 'minecraft:story/mine_stone'
	if (player.isAdvancementDone(id)) return
	player.unlockAdvancement(id)
	// Check completion before revoking Stone Age.
	const granted = player.isAdvancementDone(id)
	player.revokeAdvancement(id)
	console.info('player-advancement-cycle ' + (granted + ' / ' + player.isAdvancementDone(id)))
})
```

## What it does

Skips players who already have the advancement. Granting it marked it complete. Revoking it returned it to the incomplete state.

Granting the same completed advancement again fired no additional callback. Revoking it twice and granting it again fired one more callback. Granting and revoking a missing ID left the real advancement untouched.
