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
  - core.server.stack-head
  - core.server.stack-head-base64
  - core.server.stack-head-url
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.playerHeadFromSkinHash(hash)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hash` | `'0'.repeat(64)` | Skin texture hash used to build the profile. |

`Item.playerHeadFromSkinHash(hash)` receives a placeholder made of 64 zeros. The example checks the stored property only.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build a player head using a placeholder texture reference.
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

Builds a head from a 64-character placeholder hash. The log checks for a stored texture property. This example reads profile data only. It supplies no usable skin.
