---
title: "Add tooltip lines during registration"
topic_id: core.startup.item-tooltip
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-tooltip.example1
---

Save this in `kubejs/startup_scripts/item-tooltip.js`. Restart the server.

## Syntax

`event.create(id).texture(texture).tooltip(text).tooltip(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_gem'` | Registry name for the new entry. |
| `texture` | `'minecraft:item/diamond'` | Resource location of the texture. |
| `tooltip.text` | `'First note'` | Text to display. |
| `tooltip.text (2)` | `'Second note'` | Text to display. |

`.tooltip(text)` appends a line. Call it twice to add the notes in order.

## Example

```javascript
// Select the item registry and supply the callback.
StartupEvents.registry('item',event=>{
	// Use the diamond texture and append the two notes in display order.
	event.create('sample_gem').texture('minecraft:item/diamond').tooltip('First note').tooltip('Second note')
})
```

## What it does

The client listed First note before Second note on the sample gem. The first note was absent from a vanilla diamond.
