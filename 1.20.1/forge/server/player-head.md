---
title: "Create a named player head"
topic_id: core.server.player-head
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-head.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/player-head.js`

```javascript
// Create a named player head.
ServerEvents.loaded(event => {
	const named = Item.playerHead('Alex')
	const uuid = Java.loadClass('java.util.UUID').fromString(
		'00000000-0000-0000-0000-000000000001'
	)
	// Create a named player head.
	const custom = Item.playerHead(uuid, 'e30=')
	// Create a named player head.
	const blank = Item.playerHead(uuid, '')
	const byUrl = Item.playerHeadFromUrl('https://textures.minecraft.net/texture/abcd')
	const byHash = Item.playerHeadFromSkinHash('abcd')
	function data(s) {
		return s.nbt.getCompound('SkullOwner')
	}
	function payload(s) {
		return data(s)
			.getCompound('Properties')
			// Create a named player head.
			.getList('textures', 10)
			.getCompound(0)
			.getString('Value')
	}
	console.info(
		'CORE1201 named ' + [named.id, named.nbt.getString('SkullOwner')].join('/') + ' END'
	)
	console.info(
		'CORE1201 custom ' +
			[
				data(custom).getUUID('Id').equals(uuid),
				payload(custom),
				data(blank).contains('Properties')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 matching ' +
			[data(byUrl).equals(data(byHash)), String(payload(byUrl)).length > 20].join('/') +
			' END'
	)
})
```

## What it does

The stack returned by `Item.playerHead('Alex')` was a Minecraft player head with Alex stored as its owner. The two-argument overload took a UUID and a Base64 string. A blank string left the texture properties absent.
