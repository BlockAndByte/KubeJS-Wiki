---
layout: wiki
title: "Set a raid hero gift"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Set raid hero gifts using the values below.
	event.setRaidHeroGifts(
		'minecraft:farmer',
		'minecraft:gameplay/hero_of_the_village/librarian_gift'
	)
})
```

## What it does

Assigns the librarian gift loot table to the farmer’s raid hero gift entry.
