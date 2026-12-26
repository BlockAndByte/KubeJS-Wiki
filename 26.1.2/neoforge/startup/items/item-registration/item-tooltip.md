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

## What it does

The server-generated tooltip contains `Harvest` after the item name.
