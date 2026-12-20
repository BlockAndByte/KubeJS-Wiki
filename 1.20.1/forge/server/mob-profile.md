---
title: "Read a mob profile"
topic_id: core.server.mob-profile
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mob-profile.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/mob-profile.js`

```javascript
// Read a mob profile.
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

The pig's `getProfile()` returned its UUID as the profile ID and the same UUID in string form as the name.
