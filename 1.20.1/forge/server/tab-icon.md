---
title: "Change a creative tab icon in memory"
topic_id: core.server.tab-icon
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tab-icon.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/tab-icon.js`

## Syntax

`tab.kjs$setIcon(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Item stack to use. |

`tab.kjs$setIcon(stack)` temporarily replaces the Combat icon on the server. Save the previous icon first.

## Example

```javascript
// Change a creative tab icon in memory.
ServerEvents.loaded(event => {
	// Find the Combat tab.
	const tab = Utils.findCreativeTab('minecraft:combat')
	// Save its title.
	const prev = tab.displayName
	// Save its icon.
	const icon = tab.iconItem
	tab.kjs$setDisplayName(Text.of('Equipment'))
	tab.kjs$setIcon(Item.of('minecraft:diamond_hoe'))
	// Read the temporary title.
	const title = tab.displayName.string
	// Read the temporary icon.
	const item = tab.iconItem.id
	tab.kjs$setDisplayName(prev)
	tab.kjs$setIcon(icon)
	// Use the Overworld for the separate entity check.
	const l = event.server.overworld()
	// Prepare the pig.
	const a = l.createEntity('minecraft:pig')
	// Prepare the cow.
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

For bold gold text with italics turned off, replace `Text.of('Equipment')` with `Text.of('Equipment').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The call `tab.kjs$setIcon(Item.of('minecraft:diamond_hoe'))` changed the server's tab icon item to a diamond hoe. The saved icon was restored afterward.
