---
title: "Set javelin throwing damage"
topic_id: addon.kubejs-tfc.set-javelin-throwing-damage
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.set-javelin-throwing-damage.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_set-javelin-throwing-damage.js`. Restart Minecraft.

## Syntax

`event.create(id, type).thrownDamage(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:field_javelin'` | Registry name for the new entry. |
| `type` | `'tfc:javelin'` | Selects the builder type. |
| `value` | `7` | Damage dealt when thrown. |

`thrownDamage(value)` sets the javelin’s thrown damage property.

## Example

```javascript
// Register a javelin with an explicit thrown damage value.
StartupEvents.registry('item', event => {
	// Supply the new item ID and the TerraFirmaCraft javelin builder.
	event.create('kubejs:field_javelin', 'tfc:javelin').thrownDamage(7)
})
```

## What it does

The field javelin reported 7 and a second one configured with 10 reported 10. Both values describe the item before combat modifiers.
