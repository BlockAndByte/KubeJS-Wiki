---
title: "Set fluid disk capacity"
topic_id: addon.refined-storage-kubejs-compat-custom-disks-js.customdisksjs-fluid
kind: guide
addon_id: refined-storage-kubejs-compat-custom-disks-js
folders:
  - startup_scripts
examples:
  - addon.refined-storage-kubejs-compat-custom-disks-js.customdisksjs-fluid.example
section: Addons
---

Choose the form that fits your script. Run the examples separately.

## Set the capacity of a new fluid disk

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Register a new fluid disk for Refined Storage. Restart Minecraft before checking a fresh disk.

### Syntax

`M(M)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `M` | `2` | Capacity in millions of fluid units. |

`RSDisks.fluid('reservoir', { capacity: M(2), name: 'Reservoir', tooltip: ['Fluid storage'] })` ID, settings.

### Example

```javascript
// Create a new two-million-unit fluid disk.
// ID, settings.
RSDisks.fluid('reservoir', {
	capacity: M(2),
	name: 'Reservoir',
	tooltip: ['Fluid storage']
})
```

### What it does

A fresh disk created storage with a capacity of 2,000,000 units. This check read the backing storage after initialization.

### Issues

> Changing the capacity of an existing disk with RSDisks.modify stored the new setting, but newly initialized 64B fluid disks still held 64,000 units. The same problem affected a 1K item disk. It held 1,024 units after the setting was changed to 3,000.

## Limit a fluid disk to one bucket

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Restart Minecraft after saving the startup script. Look for Small Tank in the item list.

### Syntax

`K(K)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `K` | `1` | Capacity in thousands of storage units. |

`RSDisks.fluid('small_tank', { capacity: K(1), name: 'Small Tank' })` ID, settings.

### Example

```javascript
// Register a disk that holds 1,000 fluid units.
// ID, settings.
RSDisks.fluid('small_tank', { capacity: K(1), name: 'Small Tank' })
```

### What it does

`K(1)` sets a limit of 1,000 fluid units. The disk accepted 1,000 units of water and refused another unit until space became available. Extracting 1,000 emptied the disk.
