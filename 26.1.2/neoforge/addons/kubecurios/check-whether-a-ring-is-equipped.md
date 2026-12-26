---
title: Check whether a ring is equipped
topic_id: addon.kubecurios.check-whether-a-ring-is-equipped
kind: reference
addon_id: kubecurios
folders:
  - server_scripts
section: Addons
---

[Configure the ring slot](assign-and-validate-the-ring-slot.md) first. Call `CuriosUtils.isEquipped(player, 'ring')` with the configured slot name. With a simulated player, the helper returned `false` for an empty slot, `true` with the ring equipped and `false` after clearing it.

## Address a slot in KubeCurios 1.4.1

Use `CuriosUtils.findEquipped(player, 'kubejs:amber_ring')` when the same item can occupy several slots. The returned list contained charm positions 0 and 1 and ring position 0. A missing ID returned an empty list. Each match exposed `slot()`, `index()`, `itemId()` and `stack()`.

The result is a snapshot. After clearing one charm and replacing the ring, the original list still had three entries. A fresh lookup returned one.

### Syntax

`CuriosUtils.findEquipped(player, itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Wearer whose active slots are searched. |
| `itemId` | `'kubejs:amber_ring'` | Item to find across all equipped positions. |

`CuriosUtils.getSlotItem(player, slot, index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Wearer to inspect. |
| `slot` | `'ring'` | Slot type to read. |
| `index` | `0` | First position in that slot type. |

`CuriosUtils.clearSlot(player, slot, index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Wearer whose equipment changes. |
| `slot` | `'charm'` | Slot type to clear. |
| `index` | `1` | Second charm position. |

`CuriosUtils.replaceSlot(player, slot, index, replacement)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Wearer whose equipment changes. |
| `slot` | `'ring'` | Slot type to change. |
| `index` | `0` | First ring position. |
| `replacement` | `Item.of('kubejs:blue_ring')` | Stack to put in the selected position. |

### Slot changes

The first ring changed to the blue ring. The second charm position became empty. At an out-of-range ring index, reading returned an empty stack and clearing returned `false`. An unknown replacement ID returned `false`.
