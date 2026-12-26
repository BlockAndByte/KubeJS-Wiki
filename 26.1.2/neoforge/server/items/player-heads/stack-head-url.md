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
  - core.server.stack-head-base64
  - core.server.stack-head
  - core.server.stack-head-hash
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.playerHeadFromUrl(url)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `url` | `'https://textures.minecraft.net/texture/' + '0'.repeat(64)` | Address of the skin texture. |

`Item.playerHeadFromUrl(url)` receives a Minecraft texture URL. The placeholder identifies no verified skin.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build a player head using a placeholder texture reference.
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

Builds a head from a placeholder Minecraft texture URL. The log checks for a stored texture property. This example reads profile data only. It supplies no usable skin.
