---
layout: wiki
title: "Set a parrot imitation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Set parrot imitation using the values below.
	event.setParrotImitation('minecraft:pig', 'minecraft:entity.zombie.ambient')
})
```

## What it does

Uses the zombie ambient sound for the pig’s parrot-imitation entry.
