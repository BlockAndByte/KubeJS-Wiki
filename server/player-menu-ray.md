---
layout: wiki
title: "Search for a chicken in the player\u2019s line of sight"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a light gray concrete with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:light_gray_concrete', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  console.info('player-menu-ray ' + (player.rayTraceEntity(5, entity => String(entity.getType()) === 'minecraft:chicken') != null))
})
```

## What it does

Checks for a chicken along the player’s view direction within five blocks. A chicken two blocks ahead at eye height returned `true`. The check returned `false` without a target.
