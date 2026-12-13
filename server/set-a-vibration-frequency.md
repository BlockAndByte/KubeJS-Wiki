---
layout: wiki
title: "Set a vibration frequency"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.generateData('after_mods', event => {
    event.setVibrationFrequency('minecraft:step', 7)
})
```

## What it does

Sets the step game event’s vibration frequency entry to 7.
