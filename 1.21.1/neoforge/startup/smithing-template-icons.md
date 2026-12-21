---
title: "Choose smithing template icons"
topic_id: core.startup.smithing-template-icons
kind: reference
folders:
  - startup_scripts
---

When registering a `kubejs:smithing_template` item, choose which empty slots should show a hint. The two lists are separate.

| Slot | Builder method | Registered icons |
| --- | --- | --- |
| Base | `armorIcons()` | Helmet, chestplate, leggings and boots |
| Base | `toolIcons()` | Hoe, axe, sword, shovel and pickaxe |
| Base | `equipmentIcons()` | All nine armor and tool icons |
| Addition | `crystalIcons()` | Redstone dust, quartz, emerald, diamond, lapis and amethyst shard |
| Addition | `ingotAndCrystalIcons()` | All six crystal icons plus an ingot |

To choose a single icon, use `hoeIcon()` or `diamondIcon()`. The explicit calls `addAppliesToSlotIcon('minecraft:item/empty_slot_hoe')` and `addIngredientsSlotIcon('minecraft:item/empty_slot_diamond')` registered the same IDs.
