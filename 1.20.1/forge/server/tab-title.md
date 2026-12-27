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

`tab.kjs$setDisplayName(text)` updates the server definition temporarily. The sample saves and restores the title and icon.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Utils.findCreativeTab(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:combat'` | Identifies the entry. |

Runs when the server finishes loading.

## Example

```javascript
// Change a creative tab title in memory.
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

Calling `tab.kjs$setDisplayName(Text.of('Equipment'))` changed the server-side display name of Combat to Equipment. Restoring the saved component returned it to Combat. This does not establish client synchronization.
