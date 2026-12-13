---
layout: wiki
title: "Define particle textures"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.generateAssets('after_mods', event => {
  event.particle('example:stars', particle => particle.texture('minecraft:flame').textures(['minecraft:heart']))
})
```

## What it does

Creates `particles/stars.json`. The final `textures` call replaced the earlier flame entry, leaving only `minecraft:heart`. This generates a resource without registering new content.
