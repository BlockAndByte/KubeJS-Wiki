---
title: Check the old fire resistance switch
topic_id: core.server.guide-parts-fire-before
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-fire-before.example
section: Server scripts
related:
  - core.server.guide-parts-modifier
  - core.server.guide-parts-attribute
  - core.server.guide-parts-speed
  - core.server.guide-parts-bundle
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

On this build the old boolean setter leaves the damage resistance component in place.

## Syntax

The first check asks whether resistance exists. The second asks whether it is absent after setting `stack.fireResistant = false`.

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:damage_resistant': { types: '#minecraft:is_fire' } }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:stick', {
		'minecraft:damage_resistant': { types: '#minecraft:is_fire' }
	})
	// Look up minecraft:damage_resistant in stack.
	const before = stack.get('minecraft:damage_resistant') != null
	stack.fireResistant = false
	console.info(
		'Check the old fire resistance switch = ' +
			(before + ' / ' + (stack.get('minecraft:damage_resistant') == null))
	)
})
```

## What it does

The log shows `true / false`. Resistance was present at the start, and the final check for its absence failed. The deprecated boolean setter left the component in place.
