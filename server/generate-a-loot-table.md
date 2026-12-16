---
layout: wiki
title: "Generate a loot table"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	event.json('kubejs:loot_table/audit_torch', {
		type: 'minecraft:generic',
		pools: [{ rolls: 1, entries: [{ type: 'minecraft:item', name: 'minecraft:torch' }] }]
	})
})
```

## What it does

Loads a loot table that rolls exactly one torch.
