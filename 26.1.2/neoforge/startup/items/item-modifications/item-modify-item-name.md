---
title: Replace the default item name
topic_id: core.startup.item-modify-item-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-item-name.example
section: Startup scripts
related:
  - core.startup.item-modify-read
  - core.startup.item-modify-remove
  - core.startup.item-modify-components
  - core.startup.item-modify-base
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Flint chip'` | Content of the new text component. |

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:flint'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.itemName` to `Text.of('Flint chip')` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:flint and apply the changes in the callback.
	event.modify('minecraft:flint', item => {
		item.itemName = Text.of('Flint chip')
	})
})
```

To combine settings for `minecraft:flint`, add this line at the start of the `item => { … }` callback.

- `item.lore = [Text.of('Garden')]`

For bold gold text with italics turned off, replace `Text.of('Flint chip')` with `Text.of('Flint chip').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The name of a new flint stack reads `Flint chip`.
