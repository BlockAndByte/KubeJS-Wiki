---
title: Set both lore lists
topic_id: core.startup.item-modify-styled-lore
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-styled-lore.example
section: Startup scripts
related:
  - core.startup.item-modify-note
  - core.startup.item-modify-block-data
  - core.startup.item-modify-bucket
  - core.startup.item-modify-resist
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`item.setLore(lines, styledLines)` takes the original lines first and their formatted versions second.

`ItemEvents.modification(callback)`

Runs when `ItemEvents.modification` fires.

`item.setLore([Text.of('Garden')], [Text.of('Garden').gold()])` Lines, styled lines.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:fire_charge and apply the changes in the callback.
	event.modify('minecraft:fire_charge', item => {
		// Supply the raw Garden line first and its gold version second.
		item.setLore([Text.of('Garden')], [Text.of('Garden').gold()])
	})
})
```

## What it does

The raw lore contains `Garden`. The corresponding styled line has the gold color.
