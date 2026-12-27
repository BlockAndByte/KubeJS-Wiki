---
title: Add an item tooltip
topic_id: core.startup.item-tooltip
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-tooltip.example
section: Startup scripts
related:
  - core.startup.add-item
  - core.startup.item-immune
  - core.startup.item-snow
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).tooltip(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_tooltip'` | Registry name for the new entry. |
| `text` | `Text.of('Harvest')` | Text to display. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Harvest'` | Content of the new text component. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_tooltip with the settings below.
	event.create('kubejs:item_tooltip').tooltip(Text.of('Harvest'))
})
```

For bold gold text with italics turned off, replace `Text.of('Harvest')` with `Text.of('Harvest').gold().bold().italic(false)`. Keep any following calls on the same component.

### Example with optional settings

Replace `event.create('kubejs:item_tooltip')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_tooltip').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The server-generated tooltip contains `Harvest` after the item name.
