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

`item.setLore(lines, styledLines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `lines` | `[Text.of('Garden')]` | Text lines to display. |
| `styledLines` | `[Text.of('Garden').gold()]` | Separate list of styled lore components. |

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Garden'` | Content of the new text component. |

`Text.of(value).gold()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Garden'` | Content of the new text component. |

`item.setLore(lines, styledLines)` takes the original lines first and their formatted versions second.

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

To combine settings for `minecraft:fire_charge`, add this line at the start of the `item => { … }` callback.

- `item.itemName = Text.of('Garden tool')`

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The raw lore contains `Garden`. The corresponding styled line has the gold color.
