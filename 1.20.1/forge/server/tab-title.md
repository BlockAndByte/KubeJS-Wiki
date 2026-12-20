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
	// Move to the given X, Y and Z coordinates. Y sets the height.
	a.setPosition(0, 80, 0)
	// Move to the given X, Y and Z coordinates. Y sets the height.
	b.setPosition(1, 80, 0)
	console.info(
		'tab ' +
			[title, item, tab.displayName.string, tab.iconItem.id === icon.id].join('/')
	)
	console.info(
		'profile ' +
			[
				a.getProfile().id.equals(a.uuid),
				a.getProfile().name === String(a.uuid),
				a.canEntityBeSeen(b)
			].join('/')
	)
})
```

## What it does

Calling `tab.kjs$setDisplayName(Text.of('Equipment'))` changed the server-side display name of Combat to Equipment. Restoring the saved component returned it to Combat. This does not establish client synchronization.
