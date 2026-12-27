---
title: Include dye in the tooltip
topic_id: core.startup.item-modify-dyed-tooltip
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-dyed-tooltip.example
section: Startup scripts
related:
  - core.startup.item-modify-hidden
  - core.startup.item-modify-hide
  - core.startup.item-modify-unbreakable
  - core.startup.item-modify-read
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:leather_boots'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Assign an RGB number to `item.dyedColorWithTooltip`. The example checks the stored color only.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:leather_boots and apply the changes in the callback.
	event.modify('minecraft:leather_boots', item => {
		item.dyedColorWithTooltip = 0x1155aa
	})
})
```

To combine settings for `minecraft:leather_boots`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The default dye component on leather boots stores the color `#1155AA`. The server check covers the color value only.
