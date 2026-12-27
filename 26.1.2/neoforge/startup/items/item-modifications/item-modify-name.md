---
title: Add a custom item name
topic_id: core.startup.item-modify-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-name.example
section: Startup scripts
related:
  - core.startup.item-modify-add-resist
  - core.startup.item-modify-glint
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Sea glass'` | Content of the new text component. |

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:prismarine_crystals'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.customName` to `Text.of('Sea glass')` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:prismarine_crystals and apply the changes in the callback.
	event.modify('minecraft:prismarine_crystals', item => {
		item.customName = Text.of('Sea glass')
	})
})
```

To combine settings for `minecraft:prismarine_crystals`, add these lines at the start of the `item => { … }` callback.

- `item.itemName = Text.of('Garden tool')`
- `item.lore = [Text.of('Garden')]`

For bold gold text with italics turned off, replace `Text.of('Sea glass')` with `Text.of('Sea glass').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The custom name on a new stack of prismarine crystals is `Sea glass`.
