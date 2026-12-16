---
layout: wiki
title: "Grant and revoke an advancement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a disposable test world.** This grants and revokes Stone Age if it is incomplete. Right-click a purple concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:purple_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the identifier for reuse below.
	const id = 'minecraft:story/mine_stone'
	if (player.isAdvancementDone(id)) return
	player.unlockAdvancement(id)
	// Store the is advancement done result in granted.
	const granted = player.isAdvancementDone(id)
	player.revokeAdvancement(id)
	console.info('player-advancement-cycle ' + (granted + ' / ' + player.isAdvancementDone(id)))
})
```

## What it does

Skips players who already have the advancement. The test granted it, confirmed completion, revoked it and confirmed it was incomplete again.

Granting the same completed advancement again fired no additional callback. Revoking it twice and granting it again fired one more callback. Granting and revoking a missing ID left the real advancement untouched.
