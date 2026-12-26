---
title: "Register a knife"
topic_id: addon.kubejs-delight.register-a-knife
kind: guide
addon_id: kubejs-delight
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-delight.register-a-knife.example1
---

Requires [KubeJS Delight 1.21.1-1.1.6](overview.md).

Save this in `kubejs/startup_scripts/kubejs-delight_register-a-knife.js`. Restart Minecraft.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:field_knife'` | Registry name for the new entry. |
| `type` | `'farmersdelight:knife'` | Selects the builder type. |

`create(id, "farmersdelight:knife")` selects a knife builder for this ID.

## Example

```javascript
// Register a knife with Farmer's Delight.
StartupEvents.registry('item', event => {
	// Choose the registry ID and knife builder type.
	const knife = event.create('kubejs:field_knife', 'farmersdelight:knife')
	knife.tier('diamond')
	console.info('Knife ID: ' + knife.id)
})
```

## What it does

The registered knife had a durability of 1,561 with the diamond tier. This test did not check cutting board interactions.
