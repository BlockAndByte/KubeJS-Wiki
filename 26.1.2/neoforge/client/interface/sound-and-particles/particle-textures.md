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

## Syntax

`particle.texture(id).textures(ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:flame'` | Resource identifier of the texture to use. |
| `ids` | `['minecraft:heart']` | Identifiers of textures used by the model. |

`ClientEvents.generateAssets(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ClientEvents.generateAssets` fires. |

`particle.texture(id)` first selects the flame. `particle.textures(ids)` then replaces that selection with the heart texture.

## Example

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
