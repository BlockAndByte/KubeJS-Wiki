---
layout: wiki
title: "Change a mod name in tooltips"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Set the display name during startup. Restart the game after saving.

```javascript
// Give Minecraft a custom display name
Platform.getInfo('minecraft').name = 'Copper Valley'
```

## What it does

Jade resolves the Minecraft name to Copper Valley. Mod Name Tooltip includes it on a stick. In a separate run with REI, its name lookup returned Copper Valley for Minecraft and left KubeJS unchanged. The mod ID stays the same.
