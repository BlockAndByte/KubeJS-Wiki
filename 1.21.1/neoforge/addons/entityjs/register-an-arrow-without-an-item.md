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

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-an-arrow-without-an-item.js`. Restart Minecraft.

## Syntax

`event.create(id, type).item(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:marker_arrow'` | Registry name for the new entry. |
| `type` | `'entityjs:arrow'` | Selects the builder type. |
| `callback` | `item => { … }` | Configures the item form of the registered block. |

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

The marker arrow item stacked to 12. The second arrow existed as an entity without a matching item. The pickup setting registered, but pickup after a shot was not measured.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
