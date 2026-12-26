---
title: Pass values to a scripted action
topic_id: addon.irons-jewelry-js.ironsjewelry-extras
kind: guide
addon_id: irons-jewelry-js
folders:
  - server_scripts
examples:
  - addon.irons-jewelry-js.ironsjewelry-extras.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Save this script before opening the world. Look in the exported folder under kubejs for the generated material JSON.

## Syntax

`action.script(id, base, scalar).extra(key, value).extra(key, value).targetSelf()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:example'` | Identifies the entry. |
| `base` | `2` | Starting amount before the action is scaled. |
| `scalar` | `0.25` | Factor used to scale the action’s amount. |
| `extra.key` | `'count'` | Key to look up or store. |
| `extra.value` | `2` | Additional entry to include. |
| `extra.key (2)` | `'enabled'` | Key to look up or store. |
| `extra.value (2)` | `true` | Additional entry to include. |

`action.script(id, base, scalar)` names the scripted action and sets its numeric parameters. Add each extra field with `.extra(key, value)`. This example selects the wearer.

## Example

```javascript
// Define a material and export its data for inspection.
IronsJewelryEvents.serverData(event => {
	// Write the generated JSON to the local export folder.
	event.exportGeneratedJson(true)
	// Set the ingredient and attach its action.
	// ID, configurator.
	event.material('kubejs:example_extras', material => {
		material.item('minecraft:flint').quality(1).metal().color(0xaaaaaa)
		material.action(action => {
			// extra: key, value. action.script: action ID, base value, scalar value.
			action.script('kubejs:example', 2, 0.25).extra('count', 2).extra('enabled', true).targetSelf()
			console.info('Defined example_extras')
		})
	})
})
```

## What it does

The exported action has a numeric base of 2 and scalar of 0.25. Its extra fields contain the strings `"2.0"` and `"true"`. This defines the action data only. A separate handler is needed for gameplay effects.
