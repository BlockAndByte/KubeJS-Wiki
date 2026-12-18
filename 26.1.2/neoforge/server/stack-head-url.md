---
title: Set a player head texture URL
topic_id: core.server.stack-head-url
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-head-url.example
section: Server scripts
related:
  - core.server.stack-set-component
  - core.server.stack-custom-name
  - core.server.stack-base-color
  - core.server.stack-components
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the repeat result in head.
	const head = Item.playerHeadFromUrl('https://textures.minecraft.net/texture/' + '0'.repeat(64))
	console.info(
		'stack-head-url ' +
			(head.id +
				' / ' +
				head
					.toItemString()
					.includes('name:"textures",value:"eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6'))
	)
})
```

## What it does

Builds a head from a placeholder Minecraft texture URL. The log checks for a stored texture property. This example tests profile data only and supplies no usable skin.
