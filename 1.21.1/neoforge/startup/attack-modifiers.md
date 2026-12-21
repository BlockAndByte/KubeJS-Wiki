---
title: "Read an item’s attack modifiers"
topic_id: core.startup.attack-modifiers
kind: reference
folders:
  - startup_scripts
---

Inside `ItemEvents.modification`, read `item.baseAttackDamage` and `item.baseAttackSpeed` on the item passed to `event.modify`. These are item modifiers. The player’s own attributes also affect combat.

| Diamond sword settings | Base damage | Base speed | `attackDamage` | `attackSpeed` |
| --- | --- | --- | --- | --- |
| `setAttackDamage(9)` and `setAttackSpeed(-2)` | 9 | -2 | 7 | 7 |
| `setBaseAttackDamage(8)` and `setBaseAttackSpeed(-3)` | 8 | -3 | 5 | 5 |

## Issues

> In both checks the combined getters added the damage and speed modifiers together. Reading `attackSpeed` alone would have given a positive value even though the stored speed modifier was negative. The base getters agreed with the separate values on the resulting sword.
