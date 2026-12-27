---
title: "Inspect the item in either hand"
topic_id: core.get-started.inspect-held-item
kind: reference
checked_kubejs: 26.1.2-8.0.9
---

Hold the item in your main hand and run `/kjs hand` in chat. Use `/kjs offhand` to inspect the other hand. The commands were checked with operator access in a local world.

## Read the result

| What the player held | Stack shown in chat |
| --- | --- |
| Empty main hand | `minecraft:air` |
| Three stone in the main hand | `'3x minecraft:stone'` |
| Two apples in the offhand | `'2x minecraft:apple'` |
| Diamond hoe with 7 damage | `'minecraft:diamond_hoe[damage=7]'` |

Use the item ID when any damage value should match. Keep the damage data when you need to distinguish that particular stack. The count and quotes are part of the displayed stack expression, not the registry ID.
