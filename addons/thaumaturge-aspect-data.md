---
layout: wiki
title: "Register a compound aspect"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Load the world after saving this script so the aspect can enter the registry.

```javascript
// Generate the aspect definition after the mods supply their data.
ServerEvents.generateData('after_mods', event => {
	// Combine air and order under a new aspect ID.
	ThaumaturgeData.aspect(event, 'kubejs:sky_test', {
		tag: 'sky_test',
		color: 3368601,
		components: ['thaumaturge:aer', 'thaumaturge:ordo']
	})
})
```

## What it does

The world registry contains the compound aspect with the supplied tag, color and two components. The script registers the aspect without giving you an item. In a separate hotbar check, crystals made with this aspect appeared blue alongside yellow Aer and orange Ignis crystals.
