---
layout: wiki
title: "Set a raid hero gift"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.generateData('after_mods', event => {
    event.setRaidHeroGifts('minecraft:farmer', 'minecraft:gameplay/hero_of_the_village/librarian_gift')
})
```

## What it does

Assigns the librarian gift loot table to the farmer’s raid hero gift entry.
