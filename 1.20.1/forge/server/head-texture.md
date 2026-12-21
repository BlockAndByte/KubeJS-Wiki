---
title: "Set a head texture by skin hash"
topic_id: core.server.head-texture
kind: guide
folders:
  - server_scripts
examples:
  - core.server.head-texture.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/head-texture.js`

## Syntax

`Item.playerHeadFromSkinHash(hash)` takes the texture identifier alone. The example compares owner data with the URL form. The short placeholder does not establish that the texture renders.

## Example

```javascript
// Set a head texture by skin hash.
ServerEvents.loaded(event => {
	// Use a player name first.
	const named = Item.playerHead('Alex')
	// Prepare the test owner UUID.
	const uuid = Java.loadClass('java.util.UUID').fromString(
		'00000000-0000-0000-0000-000000000001'
	)
	// Set a head texture by skin hash.
	const custom = Item.playerHead(uuid, 'e30=')
	// Set a head texture by skin hash.
	const blank = Item.playerHead(uuid, '')
	// Use a texture URL.
	const byUrl = Item.playerHeadFromUrl('https://textures.minecraft.net/texture/abcd')
	// Compare the hash-only form.
	const byHash = Item.playerHeadFromSkinHash('abcd')
	function data(s) {
		return s.nbt.getCompound('SkullOwner')
	}
	function payload(s) {
		return data(s)
			.getCompound('Properties')
			// Set a head texture by skin hash.
			.getList('textures', 10)
			.getCompound(0)
			.getString('Value')
	}
	console.info(
		'named ' + [named.id, named.nbt.getString('SkullOwner')].join('/')
	)
	console.info(
		'custom ' +
			[
				data(custom).getUUID('Id').equals(uuid),
				payload(custom),
				data(blank).contains('Properties')
			].join('/')
	)
	console.info(
		'matching ' +
			[data(byUrl).equals(data(byHash)), String(payload(byUrl)).length > 20].join('/')
	)
})
```

## What it does

Calling `Item.playerHeadFromSkinHash(hash)` produced the same owner data as `Item.playerHeadFromUrl(url)` with the corresponding Minecraft texture URL. This verifies how the item data is built. It does not validate the texture or its appearance.
