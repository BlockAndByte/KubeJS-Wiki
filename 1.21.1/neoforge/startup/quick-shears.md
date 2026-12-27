---
title: "Set the breaking speed of shears"
topic_id: core.startup.quick-shears
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.quick-shears.example1
---

Save this in `kubejs/startup_scripts/quick-shears.js`. Restart Minecraft and open a world.

## Syntax

`event.create(id, type).displayName(text).texture(texture).speedBaseline(speed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'quick_shears'` | Registry name for the new entry. |
| `type` | `'shears'` | Selects the builder type. |
| `text` | `'Quick Shears'` | Name shown in game for the registered entry. |
| `texture` | `'minecraft:item/shears'` | Resource location of the texture. |
| `speed` | `10` | Starting speed before modifiers. |

The baseline controls the breaking speed on wool. Other blocks can use a multiplier or a fixed value.

## Example

```javascript
// Register a pair of shears with a custom breaking speed.
StartupEvents.registry('item', event => {
	// Use the shears builder for the new item.
	event.create('quick_shears', 'shears')
		.displayName('Quick Shears')
		.texture('minecraft:item/shears')
		.speedBaseline(10)
})
```

### Example with optional settings

Replace `event.create('quick_shears', 'shears')` with the following expression. Keep the rest of the chain in place.

`event.create('quick_shears', 'shears').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The new item is `kubejs:quick_shears`. These values are the tool’s destroy speed for each block, not a duration in ticks.

| Block | Speed with a baseline of 10 |
| --- | --- |
| White wool | 10 |
| Cobweb | 30 |
| Vine and glow lichen | 4 |
| Oak leaves | 15 |
