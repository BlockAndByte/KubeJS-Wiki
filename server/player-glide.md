---
layout: wiki
title: "Check a grounded elytra boost"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a lime wool with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:lime_wool', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const before = player.getDeltaMovement()
  player.boostElytraFlight()
  console.info('player-glide ' + ([player.isFallFlying(), before.equals(player.getDeltaMovement())].join(' / ')))
})
```

## What it does

The grounded player was not gliding and the velocity remained unchanged. Compare [a gliding player](player-flight.md).
