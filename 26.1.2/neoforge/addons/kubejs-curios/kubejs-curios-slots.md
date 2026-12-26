---
title: Create and reload player slots
check_scope: Server slot and tag
topic_id: addon.kubejs-curios.slots
kind: guide
custom_run: true
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
examples:
  - addon.kubejs-curios.slots.example
---

Create a slot for an emerald with KubeJSCurios 2.0.0. Pair this with [the emerald capability](kubejs-curios-items.md) and restart Minecraft.

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`event.addCurioTag(slotId, itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slotId` | `'gem'` | Slot type whose accepted item tag is extended. |
| `itemId` | `'minecraft:emerald'` | Item added to the slot’s tag. |

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.addCurioSlot(addCurioSlot).size(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `addCurioSlot` | `'gem'` | Accessory slot to register. |
| `value` | `1` | Size of the configured entry. |

`addCurioEntity` assigns the slot to players. `addCurioTag(slotId, itemId)` makes the emerald eligible for it.

`event.addCurioSlot('gem')` Give the gem slot room for one item.

## Example

```javascript
// Generate slot data after mods load, using the data event.
ServerEvents.generateData('after_mods', event => {
	// Give the gem slot room for one item.
	event.addCurioSlot('gem').size(1)
	// Attach the gem slot to players.
	event.addCurioEntity('gem').player().slots('gem')
})

// Edit item tags using the tag event.
ServerEvents.tags('item', event => {
	// Allow the gem slot to accept an emerald.
	event.addCurioTag('gem', 'minecraft:emerald')
})
```

## What it does

Players get one gem slot. It accepts the emerald and rejects a stick. Equip the emerald and [check the slot](kubejs-curios-equipment.md).

## Create a player slot

Use `addCurioSlot` in `ServerEvents.generateData('after_mods', …)` to define a slot. In the same event, use `addCurioEntity` with `player()` and `slots` to assign it to players. Use `addCurioTag` in the item tag event to allow the item.

To make room for a second item, increase the slot size from one to two and reload. The server then reports two positions.

## Reload with a connected player

With Curios API 15.0.1 in an integrated world, both client and server reported the new slot definition size after a reload from one to two and again after restoring it to one. An emerald in a separate slot stayed equipped throughout. Replacing it with a diamond and clearing that slot both synchronized to the connected client.
