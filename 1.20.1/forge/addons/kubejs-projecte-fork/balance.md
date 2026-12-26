---
title: "Change a player\u2019s EMC balance"
topic_id: addon.kubejs-projecte-fork.balance
kind: guide
addon_id: kubejs-projecte-fork
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-projecte-fork.balance.example1
---

Requires [KubeJS ProjectE Fork 1.0](https://modrinth.com/mod/kubejs-projecte-fork/version/KLeYooZr).

`kubejs/server_scripts/kubejs-projecte-fork_balance.js`

Use a test world. This runs for every player who logs in and temporarily replaces their EMC balance.

## Syntax

`ProjectE.getPlayerEMC(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player affected by the operation. |

`ProjectE.getPlayerEMC(player)` saves the balance for restoration in `finally`. Pass the player and an amount as a string to `setPlayerEMC` to replace the balance or `addPlayerEMC` to increase it.

## Example

```javascript
// Change the joining player's EMC temporarily, then restore the original balance.
PlayerEvents.loggedIn(event => {
	// Use the player associated with this login.
	const player = event.player
	// Save the balance as a string to preserve large numbers.
	const saved = ProjectE.getPlayerEMC(player)
	try {
		// Set this player's EMC to 128.
		ProjectE.setPlayerEMC(player, '128')
		console.info('starting ' + ProjectE.getPlayerEMC(player))
		// Add another 64 EMC to the same player.
		ProjectE.addPlayerEMC(player, '64')
		console.info('total ' + ProjectE.getPlayerEMC(player))
	} finally {
		// Restore the saved amount to this player.
		ProjectE.setPlayerEMC(player, saved)
		console.info('restored ' + (ProjectE.getPlayerEMC(player) == saved))
	}
})
```

## What it does

This example temporarily changes player EMC on login. It prints 128, then 192, and checks that the saved balance was restored.
