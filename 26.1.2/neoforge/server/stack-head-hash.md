---
title: Create a head from a skin hash
topic_id: core.server.stack-head-hash
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-head-hash.example
section: Server scripts
related:
  - core.server.stack-copy
  - core.server.stack-types
  - core.server.stack-head
  - core.server.stack-sized
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the repeat result in head.
	const head = Item.playerHeadFromSkinHash('0'.repeat(64))
	console.info(
		'stack-head-hash ' +
			(head.id +
				' / ' +
				head
					.toItemString()
					.includes('name:"textures",value:"eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6'))
	)
})
```

## What it does

Builds a head from a 64-character placeholder hash. The log checks for a stored texture property. This example tests profile data only and supplies no usable skin.
