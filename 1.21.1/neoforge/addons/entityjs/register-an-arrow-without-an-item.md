---
title: "Register an arrow without an item"
topic_id: addon.entityjs.register-an-arrow-without-an-item
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-an-arrow-without-an-item.example1
---

Tested with [EntityJS 1.5.5](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-an-arrow-without-an-item.js`. Restart Minecraft.

## Syntax

`event.create(id, type).item(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:marker_arrow'` | Registry name for the new entry. |
| `type` | `'entityjs:arrow'` | Selects the builder type. |
| `callback` | `item => { … }` | Configures the item fired by a bow. |

`event.create(id, type).noItem()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:flight_only'` | Registry name for the new entry. |
| `type` | `'entityjs:arrow'` | Selects the builder type. |

`item(callback)` configures the matching item. `noItem()` skips item registration.

## Example

```javascript
// Register two arrows with different item settings.
StartupEvents.registry('entity_type', event => {
	// Create a marker arrow and configure its matching item.
	event.create('kubejs:marker_arrow', 'entityjs:arrow')
		.item(item => item.maxStackSize(12).canBePickedup(false))
	// Register the second arrow as an entity without an item.
	event.create('kubejs:flight_only', 'entityjs:arrow').noItem()
})
```

## What it does

The marker arrow item stacked to 12. The second arrow existed as an entity without a matching item. To use the marker as bow ammunition, include `kubejs:marker_arrow` in the `minecraft:arrows` item tag. For example, use `ServerEvents.tags('item', e => e.add('minecraft:arrows', 'kubejs:marker_arrow'))` in a separate server script. Without that tag, drawing the bow left the marker arrow in the off hand.

### Pickup options

With the arrow tagged, all three item configurations produced a recoverable arrow in Survival.

| Item configuration | Result after firing and walking over the arrow |
| --- | --- |
| `item.maxStackSize(12)` | The marker returned to the inventory. |
| `item.maxStackSize(12).canBePickedup(true)` | The marker returned to the inventory. |
| `item.maxStackSize(12).canBePickedup(false)` | The marker still returned to the inventory. |

EntityJS 1.5.5 set the fired arrow’s pickup flag to `1b` in each case. Avoid relying on this option to prevent recovery from a bow shot.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
