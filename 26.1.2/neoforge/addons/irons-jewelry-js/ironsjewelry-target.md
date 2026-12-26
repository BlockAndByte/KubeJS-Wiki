---
title: Read a jewelry action target
topic_id: addon.irons-jewelry-js.ironsjewelry-target
kind: guide
addon_id: irons-jewelry-js
folders:
  - server_scripts
examples:
  - addon.irons-jewelry-js.ironsjewelry-target.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Listen for the scripted action `kubejs:example`. The handler runs when that action fires.

## Syntax

`IronsJewelryEvents.action(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:example'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `IronsJewelryEvents.action` fires. |

`IronsJewelryEvents.action(id, callback)` listens for an existing action. Compare `event.target` with `event.other` and read `event.value`. The separate [extra fields example](ironsjewelry-extras.md) uses the same ID but targets the wearer.

## Example

```javascript
// Read the target and scaled value when this action fires.
// ID, action handler.
IronsJewelryEvents.action('kubejs:example', event => {
	// Compare the chosen target with the other entity.
	const other = event.other
	// Read the value after the addon applies jewelry quality.
	const value = event.value
	console.info('Other target ' + (other != null && event.target === other) + ', value ' + value)
})
```

## What it does

The effect targeted the separate entity supplied to it. With a base of 4, a scalar of 2 and quality of 1.5, the value was 5. Before limits apply, the addon subtracts 1 from quality, multiplies by the scalar and adds the base. In a separate combat check, a gemset ring crafted at the station and equipped in a Curios ring slot triggered its scripted attack action once. With a base of 3, a scalar of 0 and self-targeting disabled, the event identified the attacking player as the wearer and the cow as the target. The value was 3. Registering the listener alone does not attach an action to a ring.
