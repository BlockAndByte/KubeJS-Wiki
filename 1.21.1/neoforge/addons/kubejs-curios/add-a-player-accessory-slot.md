---
title: "Add a player accessory slot"
topic_id: addon.kubejs-curios.add-a-player-accessory-slot
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.add-a-player-accessory-slot.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_add-a-player-accessory-slot.js`. Restart Minecraft.

## Syntax

`event.addCurioSlot(name).replace(enabled).operation(operation).size(value).order(order).icon(drawable).validators(validators).dropRule(rule).renderToggle(enabled).addCosmetic(enabled).useNativeGui(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'trinket'` | Name used to associate the slot with an entity. |
| `replace.enabled` | `true` | Controls whether the new definition replaces the existing one. |
| `operation` | `'set'` | Specifies how the supplied slot count changes the existing count. |
| `value` | `2` | Size of the configured entry. |
| `order` | `31` | Position relative to other slot types. |
| `drawable` | `'curios:slot/empty_ring_slot'` | Drawable shown as the category icon. |
| `validators` | `'curios:tag'` | Rules that decide what the slot accepts. |
| `rule` | `'always_keep'` | Determines what happens to this slot on death. |
| `renderToggle.enabled` | `false` | Controls whether the player can toggle accessory rendering. |
| `addCosmetic.enabled` | `true` | Controls whether to add a cosmetic slot. |
| `useNativeGui.enabled` | `true` | Controls whether to use the native accessory interface. |

`event.addCurioEntity(name).replace(enabled).player().slots(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `addCurioEntity.name` | `'player_trinkets'` | Name used to associate the slot with an entity. |
| `enabled` | `false` | Controls whether the new definition replaces the existing one. |
| `slots.name` | `'trinket'` | Name used to associate the slot with an entity. |

`addCurioSlot(name)` defines a slot. `addCurioEntity(name)` creates a separate assignment. `player()` selects players and `slots(name)` lists the slot to assign.

## Example

```javascript
// Define a slot after mod data has loaded.
ServerEvents.generateData('after_mods', event => {
	// Add two slots with a ring icon.
	event.addCurioSlot('trinket')
		.replace(true)
		.operation('set')
		.size(2)
		.order(31)
		.icon('curios:slot/empty_ring_slot')
		.validators('curios:tag')
		.dropRule('always_keep')
		.renderToggle(false)
		.addCosmetic(true)
		.useNativeGui(true)
	// Give players access to the new slot type.
	event.addCurioEntity('player_trinkets').replace(false).player().slots('trinket')
})
```

## What it does

The player had two trinket slots. The registry reported the ring icon and the keep-on-death rule. The test reads the rule and does not kill the player.
