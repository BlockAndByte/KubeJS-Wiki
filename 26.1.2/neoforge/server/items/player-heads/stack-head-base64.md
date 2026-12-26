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
  - core.server.stack-head
  - core.server.stack-head-url
  - core.server.stack-head-hash
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.playerHeadFromBase64(uuid, encodedTextures)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `uuid` | `'00000000-0000-4000-8000-000000000001'` | Identifier of the profile attached to the head. |
| `encodedTextures` | `'eyJ0ZXh0dXJlcyI6e319'` | Encoded texture property for the head’s skin. |

`Item.playerHeadFromBase64(uuid, encodedTextures)` takes an explicit UUID and an encoded texture payload. The payload here contains an empty textures object.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the player head from base64 result in head.
	// Supply the profile UUID followed by the Base64 texture data.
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

Builds a head from an explicit UUID and an encoded empty textures object. The log checks for a stored texture property. This example reads profile data only. It supplies no usable skin.
