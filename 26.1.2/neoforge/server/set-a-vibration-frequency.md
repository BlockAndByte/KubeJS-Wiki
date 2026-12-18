---
title: Set a vibration frequency
topic_id: core.server.set-a-vibration-frequency
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-vibration-frequency.example
section: Server scripts
related:
  - core.server.set-a-parrot-imitation
  - core.server.set-a-raid-hero-gift
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Set vibration frequency using the values below.
	event.setVibrationFrequency('minecraft:step', 7)
})
```

## What it does

Sets the step game event’s vibration frequency entry to 7.
