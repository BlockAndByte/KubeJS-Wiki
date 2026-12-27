---
title: Add default lore
topic_id: core.startup.item-modify-lore
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-lore.example
section: Startup scripts
related:
  - core.startup.item-modify-add-resist
  - core.startup.item-modify-glint
  - core.startup.change-item-stack-size
  - core.startup.item-modify-key
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Ocean treasure'` | Content of the new text component. |

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:nautilus_shell'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.lore` to `[Text.of('Ocean treasure')]` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:nautilus_shell and apply the changes in the callback.
	event.modify('minecraft:nautilus_shell', item => {
		item.lore = [Text.of('Ocean treasure')]
	})
})
```

To combine settings for `minecraft:nautilus_shell`, add this line at the start of the `item => { … }` callback.

- `item.itemName = Text.of('Garden tool')`

For bold gold text with italics turned off, replace `Text.of('Ocean treasure')` with `Text.of('Ocean treasure').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

A nautilus shell has a first lore line reading `Ocean treasure`.
