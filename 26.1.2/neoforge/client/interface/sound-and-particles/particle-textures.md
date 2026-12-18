---
title: Define particle textures
topic_id: core.client.particle-textures
kind: guide
folders:
  - client_scripts
examples:
  - core.client.particle-textures.example
section: Client scripts
related:
  - core.client.particle-event
  - core.client.sound-definition
  - core.startup.register-a-sound-event
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

```javascript
// Handle ClientEvents.generateAssets with the callback below.
// Phase, generation callback.
ClientEvents.generateAssets('after_mods', event => {
	// Particle using the values below.
	// ID, impact handler.
	event.particle('example:stars', particle =>
		particle.texture('minecraft:flame').textures(['minecraft:heart']))
})
```

## What it does

Creates `particles/stars.json`. The final `textures` call replaced the earlier flame entry, leaving only `minecraft:heart`. This generates a resource without registering new content.
