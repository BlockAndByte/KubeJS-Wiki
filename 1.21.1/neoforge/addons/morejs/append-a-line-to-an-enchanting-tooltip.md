---
title: "Append a line to an enchanting tooltip"
topic_id: addon.morejs.append-a-line-to-an-enchanting-tooltip
kind: guide
addon_id: morejs
section: Addons
folders:
  - client_scripts
examples:
  - addon.morejs.append-a-line-to-an-enchanting-tooltip.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/client_scripts/morejs_append-a-line-to-an-enchanting-tooltip.js`. Restart Minecraft.

## Syntax

`event.addComponent(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `Text.of('Bring lapis lazuli')` | Text to display. |

`addComponent(text)` appends one line to the tooltip.

## Example

```javascript
// Add a reminder to the enchanting table tooltip.
MoreJS.enchantmentTableTooltip(event => {
	event.addComponent(Text.of('Bring lapis lazuli'))
})
```

For bold gold text with italics turned off, replace `Text.of('Bring lapis lazuli')` with `Text.of('Bring lapis lazuli').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The client opened an enchanting table with a diamond sword and lapis. The tooltip’s component list contained the reminder. A control inserted a line at index zero, removed it and restored the original lines.

## Issues

> In MoreJS 1.21.1-0.16.0, hovering over the first offer returned slot 55. The menu has slots 0 to 2. Reading `event.requiredLevel`, `event.clue` or `event.clueId` threw an array index error. Check that `event.slot` is between 0 and 2 before using those fields. The example only adds text and works without a slot lookup.
