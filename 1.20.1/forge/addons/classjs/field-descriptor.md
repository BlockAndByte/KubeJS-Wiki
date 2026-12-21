---
title: "Decode a Java field descriptor"
topic_id: addon.classjs.field-descriptor
kind: guide
addon_id: classjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.classjs.field-descriptor.example1
---

Requires [ClassJS 0.1-alpha.6](https://modrinth.com/mod/classjs/version/5Ofxu8pt).

`kubejs/client_scripts/classjs_field-descriptor.js`

## Syntax

`DescriptorUtils.fromFieldDescriptor('Lnet/minecraft/world/item/ItemStack;')` Decode the Java field descriptor for an item stack.

## Example

```javascript
// Decode the Java field descriptor for an item stack.
const descriptorResult = DescriptorUtils.fromFieldDescriptor('Lnet/minecraft/world/item/ItemStack;')
console.info('descriptor ' + descriptorResult)
```

## What it does

The leading `L` and final semicolon mark an object type. The result is the dotted class name `net.minecraft.world.item.ItemStack`.
