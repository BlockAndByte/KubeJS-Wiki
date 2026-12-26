---
title: "Roll a weighted list"
topic_id: addon.morejs.roll-a-weighted-list
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.roll-a-weighted-list.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_roll-a-weighted-list.js`. Restart Minecraft.

## Syntax

`builder.add(weight, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `weight` | `2` | Relative weight when choosing among entries. |
| `value` | `'minecraft:diamond_hoe'` | Entry to add to the current collection. |

`builder.build().roll()`

`add(weight, value)` adds an option. `build()` finalizes the list. `roll()` and `roll(randomSource)` each select one value.

## Example

```javascript
// Roll a list with one possible result.
ServerEvents.loaded(event => {
	// Create an empty weighted list builder.
	const builder = MoreUtils.weightedList()
	// Supply the weight and the item ID.
	builder.add(2, 'minecraft:diamond_hoe')
	console.info('Selected: ' + builder.build().roll())
})
```

## What it does

Both forms returned the only entry, the diamond hoe ID. The weight controls selection and does not multiply the item count.
