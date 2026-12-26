---
title: Limit a storage disk to 16 items
topic_id: addon.refined-storage-kubejs-compat-custom-disks-js.customdisksjs-item-limit
kind: guide
addon_id: refined-storage-kubejs-compat-custom-disks-js
folders:
  - startup_scripts
examples:
  - addon.refined-storage-kubejs-compat-custom-disks-js.customdisksjs-item-limit.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Restart Minecraft after saving the startup script. Look for Small Disk in the item list.

## Syntax

`RSDisks.item(id, options)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'small_disk'` | Item identifier used by the builder. |
| `options` | `{ capacity: 16, name: 'Small Disk' }` | Settings for the new item, including its capacity. |

`RSDisks.item('small_disk', { capacity: 16, name: 'Small Disk' })` ID, settings.

## Example

```javascript
// Register a disk that holds up to 16 items.
// ID, settings.
RSDisks.item('small_disk', { capacity: 16, name: 'Small Disk' })
```

## What it does

The disk accepted 16 apples from a larger stack. It refused another apple while full. Extracting all 16 left the disk empty.
