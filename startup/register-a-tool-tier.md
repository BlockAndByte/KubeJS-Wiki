---
layout: wiki
title: "Register a tool tier"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
const $ToolMaterials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
const $MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')

ItemEvents.toolTierRegistry(event => {
    event.addBasedOnExisting('durable_iron', 'iron', material => material.setDurability(177))
})

StartupEvents.registry('item', event => {
    event.create('durable_iron_hoe', 'hoe')
        .texture('minecraft:item/iron_hoe')
        .tier(new $MutableToolTier($ToolMaterials.wrap('durable_iron')))
})
```

## What it does

Creates an iron-based tool tier and uses it for a hoe with 177 durability. After restarting Minecraft, run `/give @s kubejs:durable_iron_hoe` to receive it.

## Issues

> In KubeJS 26.1.2-8.0.8, passing a tier name directly to `.tier()` raises a method-resolution error. The example resolves the named material and wraps it in a `MutableToolTier` before passing it to the builder.
