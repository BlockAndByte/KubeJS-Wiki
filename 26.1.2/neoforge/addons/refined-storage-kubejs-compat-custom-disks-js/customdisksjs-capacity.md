---
title: Change a custom disk capacity
topic_id: addon.refined-storage-kubejs-compat-custom-disks-js.customdisksjs-capacity
kind: guide
addon_id: refined-storage-kubejs-compat-custom-disks-js
folders:
  - startup_scripts
examples:
  - addon.refined-storage-kubejs-compat-custom-disks-js.customdisksjs-capacity.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Register a Refined Storage item disk and change its capacity before item registration closes. Restart Minecraft to load the new disk.

## Syntax

`K(K)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `K` | `2` | Capacity in thousands of storage units. |

`RSDisks.modify('pa_item', { capacity: K(4), name: 'Test Item' })` Disk ID, settings.

## Example

```javascript
// Define an item disk with two tooltip lines.
// ID, settings.
RSDisks.item('pa_item', {
	capacity: K(2),
	tooltip: ['First', 'Second']
})
// Double the capacity and change the name.
// Disk ID, settings.
RSDisks.modify('pa_item', {
	capacity: K(4),
	name: 'Test Item'
})
```

## What it does

The registered disk reported 4,000 units of capacity and retained both tooltip lines. K multiplies by 1,000. M multiplies by one million and B by one billion. The scaled result must be a whole number within the signed 64-bit range.

## Capacity and actual storage

In separate checks, new item and fluid disks stored 3,000 and 2,000,000 units. Their definitions reported rare and epic respectively, but both stacks reported common. Overriding an existing disk changed its reported capacity without changing its storage limit.

See the storage checks for [16 apples](customdisksjs-item-limit.md) and [Set fluid disk capacity](customdisksjs-fluid.md).
