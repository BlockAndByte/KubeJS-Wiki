---
layout: wiki
title: "Compare tag loading with tag membership"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  var Tags = Java.loadClass('net.minecraft.tags.ItemTags')
  console.info('Compare tag loading with tag membership (planks) = ' + (access.isTagLoaded(Tags.PLANKS)))
})

ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  var Tags = Java.loadClass('net.minecraft.tags.ItemTags')
  console.info('Compare tag loading with tag membership (context tag) = ' + (access.context().isTagLoaded(Tags.PLANKS)))
})

ServerEvents.loaded(event => {
  console.info('Compare tag loading with tag membership (oak control) = ' + (Item.of('minecraft:oak_planks').hasTag('minecraft:planks')))
})

ServerEvents.loaded(event => {
  console.info('Compare tag loading with tag membership (stone control) = ' + (Item.of('minecraft:stone').hasTag('minecraft:planks')))
})

ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  var Tags = Java.loadClass('net.minecraft.tags.BlockTags')
  console.info('Compare tag loading with tag membership (block control) = ' + (access.isTagLoaded(Tags.PLANKS)))
})
```

## What it does

Both item tag loading checks and the block tag loading check returned `false` in this callback. Oak planks still matched the item tag and stone did not. To decide if a stack belongs to a tag, use its membership check.
