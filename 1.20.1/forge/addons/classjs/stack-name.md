---
title: "Read the Java class of an item stack"
topic_id: addon.classjs.stack-name
kind: guide
addon_id: classjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.classjs.stack-name.example1
---

Requires [ClassJS 0.1-alpha.6](https://modrinth.com/mod/classjs/version/5Ofxu8pt).

`kubejs/server_scripts/classjs_stack-name.js`

## Syntax

`ClassJSUtils.getClassName(Item.of('minecraft:diamond_pickaxe').getClass())` Read the Java class name of a diamond pickaxe stack.

## Example

```javascript
// Read the Java class name of a diamond pickaxe stack.
const stackResult = ClassJSUtils.getClassName(Item.of('minecraft:diamond_pickaxe').getClass())
console.info('stack ' + stackResult)
```

## What it does

A diamond pickaxe stack reports `net.minecraft.world.item.ItemStack`. The class identifies the Java object that holds the item. Use the item ID to distinguish the pickaxe from a hoe.
