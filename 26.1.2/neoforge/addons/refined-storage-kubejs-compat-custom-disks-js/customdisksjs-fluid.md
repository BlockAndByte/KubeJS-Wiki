---
title: Set the capacity of a new fluid disk
topic_id: addon.refined-storage-kubejs-compat-custom-disks-js.customdisksjs-fluid
kind: guide
addon_id: refined-storage-kubejs-compat-custom-disks-js
folders:
  - startup_scripts
examples:
  - addon.refined-storage-kubejs-compat-custom-disks-js.customdisksjs-fluid.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Register a new fluid disk for Refined Storage. Restart Minecraft before checking a fresh disk.

## Syntax

`RSDisks.fluid('reservoir', { capacity: M(2), name: 'Reservoir', tooltip: ['Fluid storage'] })` ID, settings.

## Example

```javascript
// Create a new two-million-unit fluid disk.
// ID, settings.
RSDisks.fluid('reservoir', {
	capacity: M(2),
	name: 'Reservoir',
	tooltip: ['Fluid storage']
})
```

## What it does

A fresh disk created storage with a capacity of 2,000,000 units. This check read the backing storage after initialization.

## Issues

> Changing the capacity of an existing disk with RSDisks.modify stored the new setting, but newly initialized 64B fluid disks still held 64,000 units. The same problem affected a 1K item disk. It held 1,024 units after the setting was changed to 3,000.
