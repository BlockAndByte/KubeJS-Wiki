---
layout: wiki
title: "Grant and revoke an advancement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a disposable test world.** This grants and revokes Stone Age if it is incomplete. Right-click a purple concrete with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:purple_concrete', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const id = 'minecraft:story/mine_stone'
  if (player.isAdvancementDone(id)) return
  player.unlockAdvancement(id)
  const granted = player.isAdvancementDone(id)
  player.revokeAdvancement(id)
  console.info('player-advancement-cycle ' + (granted + ' / ' + player.isAdvancementDone(id)))
})
```

## What it does

Skips players who already have the advancement. The test granted it, confirmed completion, revoked it and confirmed it was incomplete again.
