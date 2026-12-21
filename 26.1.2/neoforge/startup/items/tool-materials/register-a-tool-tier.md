---
title: Register a tool tier
topic_id: core.startup.register-a-tool-tier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-a-tool-tier.example
section: Startup scripts
related:
  - core.server.util-tier-repair
  - core.server.util-tier-speed
  - core.startup.tool-repair
  - core.startup.tool-drops
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

In `ItemEvents.toolTierRegistry`, use `event.addBasedOnExisting(id, base, callback)` to copy iron and change its durability. In the item registry, wrap the named material in a mutable tier before calling `.tier(...)`.

## Example

```javascript
// Load the ItemToolMaterials Java class.
const $ToolMaterials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
// Load the MutableToolTier Java class.
const $MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')

// Handle ItemEvents.toolTierRegistry with the callback below.
ItemEvents.toolTierRegistry(event => {
	// Copy iron and change the new material’s durability to 177.
	// ID, base material, changes callback.
	event.addBasedOnExisting('durable_iron', 'iron', material => material.setDurability(177))
})

// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register durable_iron_hoe with the settings below.
	event
		// ID, builder type.
		.create('durable_iron_hoe', 'hoe')
		.texture('minecraft:item/iron_hoe')
		.tier(new $MutableToolTier($ToolMaterials.wrap('durable_iron')))
})
```

## What it does

Creates an iron-based tool tier and uses it for a hoe with 177 durability. After restarting Minecraft, run `/give @s kubejs:durable_iron_hoe` to receive it.

## Issues

> In KubeJS 26.1.2-8.0.8, passing a tier name directly to `.tier()` raises a method-resolution error. The example resolves the named material and wraps it in a `MutableToolTier` before passing it to the builder.
