---
title: Set a Base64 head profile
topic_id: core.server.stack-head-base64
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-head-base64.example
section: Server scripts
related:
  - core.server.round-trip-stack-codec
  - core.server.stack-ability
  - core.server.stack-loot-seed
  - core.server.stack-loot-table
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the player head from base64 result in head.
	const head = Item.playerHeadFromBase64(
		'00000000-0000-4000-8000-000000000001',
		'eyJ0ZXh0dXJlcyI6e319'
	)
	console.info(
		'stack-head-base64 ' +
			(head.id +
				' / ' +
				head.toItemString().includes('name:"textures",value:"eyJ0ZXh0dXJlcyI6e319'))
	)
})
```

## What it does

Builds a head from an explicit UUID and an encoded empty textures object. The log checks for a stored texture property. This example tests profile data only and supplies no usable skin.
