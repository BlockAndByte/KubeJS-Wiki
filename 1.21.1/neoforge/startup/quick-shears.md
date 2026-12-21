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

`builder.speedBaseline(speed)`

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

## What it does

The new item is `kubejs:quick_shears`. These values are the tool’s destroy speed for each block, not a duration in ticks.

| Block | Speed with a baseline of 10 |
| --- | --- |
| White wool | 10 |
| Cobweb | 30 |
| Vine and glow lichen | 4 |
| Oak leaves | 15 |
