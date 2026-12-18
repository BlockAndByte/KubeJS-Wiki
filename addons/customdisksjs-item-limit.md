---
layout: wiki
title: "Limit a storage disk to 16 items"
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Restart Minecraft after saving the startup script. Look for Small Disk in the item list.

```javascript
// Register a disk that holds up to 16 items.
RSDisks.item('small_disk', { capacity: 16, name: 'Small Disk' })
```

## What it does

The disk accepted 16 apples from a larger stack. It refused another apple while full. Extracting all 16 left the disk empty.
