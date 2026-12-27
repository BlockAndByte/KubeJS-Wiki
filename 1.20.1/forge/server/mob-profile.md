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

## Syntax

`a.getProfile()`

`entity.getProfile()` reads the entity’s profile. Look for the `profile` line after the separate tab check.

## Example

```javascript
// Read a mob profile.
ServerEvents.loaded(event => {
	// Find the Combat tab.
	const tab = Utils.findCreativeTab('minecraft:combat')
	// Save the title.
	const prev = tab.displayName
	// Save its icon.
	const icon = tab.iconItem
	tab.kjs$setDisplayName(Text.of('Equipment'))
	tab.kjs$setIcon(Item.of('minecraft:diamond_hoe'))
	// Read the temporary title.
	const title = tab.displayName.string
	// Inspect the temporary icon.
	const item = tab.iconItem.id
	tab.kjs$setDisplayName(prev)
	tab.kjs$setIcon(icon)
	// Select the Overworld.
	const l = event.server.overworld()
	// Prepare a pig for the profile lookup.
	const a = l.createEntity('minecraft:pig')
	// Prepare a comparison cow.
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

The pig's `getProfile()` returned its UUID as the profile ID and the same UUID in string form as the name.
