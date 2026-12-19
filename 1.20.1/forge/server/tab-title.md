---
title: "Change a creative tab title in memory"
topic_id: core.server.tab-title
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tab-title.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tab-title.js`

```javascript
// Change a creative tab title in memory.
ServerEvents.loaded(event => {
	const tab = Utils.findCreativeTab('minecraft:combat')
	const prev = tab.displayName
	const icon = tab.iconItem
	tab.kjs$setDisplayName(Text.of('Equipment'))
	tab.kjs$setIcon(Item.of('minecraft:diamond_hoe'))
	const title = tab.displayName.string
	const item = tab.iconItem.id
	tab.kjs$setDisplayName(prev)
	tab.kjs$setIcon(icon)
	const l = event.server.overworld()
	const a = l.createEntity('minecraft:pig')
	const b = l.createEntity('minecraft:cow')
	// Pass the x, y and z coordinates.
	a.setPosition(0, 80, 0)
	// Pass the x, y and z coordinates.
	b.setPosition(1, 80, 0)
	console.info(
		'CORE1201 tab ' +
			[title, item, tab.displayName.string, tab.iconItem.id === icon.id].join('/') +
			' END'
	)
	console.info(
		'CORE1201 profile ' +
			[
				a.getProfile().id.equals(a.uuid),
				a.getProfile().name === String(a.uuid),
				a.canEntityBeSeen(b)
			].join('/') +
			' END'
	)
})
```

## What it does

Calling `tab.kjs$setDisplayName(Text.of('Equipment'))` changed the server-side display name of Combat to Equipment. Restoring the saved component returned it to Combat. This does not establish client synchronization.
