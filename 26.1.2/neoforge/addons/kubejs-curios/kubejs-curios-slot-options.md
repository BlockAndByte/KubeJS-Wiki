---
title: Set slot options for an entity
topic_id: addon.kubejs-curios.slot-options
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Start with [a slot definition](kubejs-curios-slots.md). Use the builder returned by `addCurioSlot` for slot settings and the builder from `addCurioEntity` to assign the slot.

| Builder | Calls | What changed |
| --- | --- | --- |
| Slot | `size(2)`, `operation('set')`, `replace(true)`, `order(12)` | The definition stored `SET` and order 12. The cow received two positions. |
| Slot | `icon('minecraft:item/emerald')`, `validators('curios:tag')` | The definition stored the icon ID. Repeating the validator left one entry. |
| Slot | `dropRule('always_keep')` | The data recorded `always_keep`. The shorter name `keep` failed enum conversion. |
| Slot | `renderToggle(false)`, `addCosmetic(true)`, `useNativeGui(false)` | These set the render toggle, cosmetic and native interface flags in the generated data. |
| Entity | `entityTags('minecraft:undead')`, `entities('minecraft:cow')` | The tag gained a leading hash. Repeating it left one tag alongside the cow. |

## Check the slot in the Curios screen

Use `icon("curios:slot/empty_ring_slot")` for the empty ring. The ordinary item texture `minecraft:item/emerald` showed a missing sprite here. The slot with `useNativeGui(false)` stayed hidden. With `addCosmetic(true)`, the cosmetic button turned purple. With `renderToggle(true)`, clicking the toggle changed the render flag from true to false.

## Issues

> On Curios 15.0.1 with KubeJSCurios 2.0.0, calling `replace(true)` on the **entity** builder for a new cow assignment stopped the test server during data loading. This also happened without the entity tag. Use `replace(false)` on the entity builder to merge assignments. The **slot** builder kept `replace(true)` in the working test.
