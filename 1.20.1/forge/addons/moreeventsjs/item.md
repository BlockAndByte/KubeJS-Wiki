---
title: "Name a dropped apple"
topic_id: addon.moreeventsjs.item
kind: guide
addon_id: moreeventsjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.moreeventsjs.item.example1
---

Requires [MoreEventsJS 1.1.0](https://www.curseforge.com/minecraft/mc-mods/moreeventsjs/files/7583222).

`kubejs/server_scripts/moreeventsjs_item.js`

## Syntax

`ItemEntityEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEntityEvents.tick` fires. |

`ItemEntityEvents.tick(callback)` checks each dropped item. Set `customName` only when the stack is an apple and the entity age is exactly 10 ticks.

## Example

```javascript
// Give dropped apples a name once they have been on the ground for ten ticks.
ItemEntityEvents.tick(event => {
	// Read the dropped entity before checking its item.
	const drop = event.itemEntity
	if (event.age === 10 && drop.item.id === 'minecraft:apple') {
		drop.customName = Text.of('Orchard')
	}
})
```

For bold gold text with italics turned off, replace `Text.of('Orchard')` with `Text.of('Orchard').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The server gives an apple entity the name Orchard after ten ticks. A stick dropped at the same time kept its name.
