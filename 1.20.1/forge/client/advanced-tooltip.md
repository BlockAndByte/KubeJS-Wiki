---
title: "Change text for advanced tooltips"
topic_id: core.client.advanced-tooltip
kind: guide
folders:
  - client_scripts
examples:
  - core.client.advanced-tooltip.example1
---

Save this in `kubejs/client_scripts/advanced-tooltip.js`. Restart Minecraft.

## Syntax

`event.addAdvanced(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | Item or stack to use. |
| `callback` | `(stack,advanced,lines) => { … }` | Edits the tooltip lines for matching stacks. |

`event.addAdvanced(item, callback)` supplies the stack, advanced flag and editable lines to the callback.

## Example

```javascript
// Register item tooltip rules.
ItemEvents.tooltip(event=>{
	// Pass the item ID and a callback receiving the stack, advanced flag and tooltip lines.
	event.addAdvanced('minecraft:diamond_hoe',(stack,advanced,lines)=>{
		// Choose the text from the advanced flag.
		lines.add(Text.of(advanced?'More detail':'Tool'))
	})
})
```

## What it does

The diamond hoe displayed Tool in a normal tooltip and More detail in an advanced one. The stick received neither line.
