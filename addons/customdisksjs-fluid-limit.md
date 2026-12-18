---
layout: wiki
title: "Limit a fluid disk to one bucket"
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Restart Minecraft after saving the startup script. Look for Small Tank in the item list.

```javascript
// Register a disk that holds 1,000 fluid units.
RSDisks.fluid('small_tank', { capacity: K(1), name: 'Small Tank' })
```

## What it does

`K(1)` sets a limit of 1,000 fluid units. The disk accepted 1,000 units of water and refused another unit until space became available. Extracting 1,000 emptied the disk.
