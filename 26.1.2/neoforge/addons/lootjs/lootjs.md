---
title: LootJS
topic_id: addon.lootjs.overview
kind: addon
addon_id: lootjs
section: Addons
---

Change what a loot table contains or modify the items a roll produces. Use the conditions to narrow a change to a particular drop.

## Dependencies

Use KubeJS on Minecraft 26.1.2 NeoForge. The examples use LootJS 26.1.2-4.0.0.

## Guides

<span id="related-guides"></span>[Browse all addons](../index.md)

- [Add a Luck modifier to a drop](lootjs-attributes.md)
- [Add bonus chest loot for a hotbar item](lootjs-hotbar.md)
- [Add loot for fire damage](lootjs-damage-source.md)
- <span id="add-loot-conditionally"></span>[Add loot when a roll contains a diamond hoe](add-loot-when-a-roll-contains-a-diamond-hoe.md)
- [Check a mob’s Speed effect](lootjs-speed-filter.md)
- [Check the minimum loot weight and quality](lootjs-weight-floor.md)
- <span id="check-time-with-a-json-loot-condition"></span>[Check time with a JSON loot condition](check-time-with-a-json-loot-condition.md)
- [Choose a loot count format](lootjs-count-inputs.md)
- <span id="combine-a-weather-check-and-a-loot-condition"></span>[Combine a weather check and a loot condition](combine-a-weather-check-and-a-loot-condition.md)
- [Convert a loot filter to an item predicate](lootjs-food-predicate.md)
- <span id="filter-entity-loot-by-who-caused-the-drop"></span>[Filter entity loot by who caused the drop](filter-entity-loot-by-who-caused-the-drop.md)
- <span id="group-alternatives-and-sequence-entries"></span>[Group alternatives and sequence entries](group-alternatives-and-sequence-entries.md)
- [Limit a stack of sticks](lootjs-limit.md)
- [Match all or any tool actions](lootjs-tool-actions.md)
- <span id="modify-a-rolled-stack"></span>[Modify a rolled stack](modify-a-rolled-stack.md)
- [Preserve a custom name when replacing loot](lootjs-preserve.md)
- [Remove loot by index](lootjs-index.md)
- [Remove one loot entry by position](lootjs-list-removal.md)
- <span id="remove-or-replace-rolled-loot"></span>[Remove or replace rolled loot](remove-or-replace-rolled-loot.md)
- [Repeat a loot action when food is present](lootjs-group-food.md)
- [Replace items inside nested loot groups](lootjs-nested.md)
- <span id="what-it-does"></span>[Replace the bonus chest loot table](replace-the-bonus-chest-loot-table.md)
- [Restrict a random enchantment](lootjs-enchant.md)
- [Select chest loot tables by type](lootjs-table-type.md)
- [Set remaining tool durability](lootjs-durability.md)
- [Smelt iron ore in a loot pool](lootjs-smelt.md)
- <span id="target-blocks-and-entities"></span>[Target blocks and entities](target-blocks-and-entities.md)

## Issues

> `triggerExplosion()` produced no explosion during a loot roll. The same test detected both explosion events when it triggered an explosion directly through Minecraft.
>
> In exact-piece mode, `matchStructure()` can miss a structure when the loot origin has a fractional negative coordinate. The test matched the structure at the integer origin of the block and missed at a fractional negative Y position inside that same block.
