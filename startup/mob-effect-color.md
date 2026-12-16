---
layout: wiki
title: "Set an effect color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_color with the settings below.
	event.create('kubejs:mob_effect_color').color(0x12ab34)
})
```

## What it does

Stores `#12AB34` as the color value `1223476`.
