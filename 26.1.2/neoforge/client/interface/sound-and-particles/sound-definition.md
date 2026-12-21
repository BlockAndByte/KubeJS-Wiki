---
title: Generate a sound definition
topic_id: core.client.sound-definition
kind: guide
folders:
  - client_scripts
examples:
  - core.client.sound-definition.example
section: Client scripts
related:
  - core.client.particle-event
  - core.client.particle-textures
  - core.startup.register-a-sound-event
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.generateAssets(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ClientEvents.generateAssets` fires. |

## Example

```javascript
// Handle ClientEvents.generateAssets with the callback below.
// Phase, generation callback.
ClientEvents.generateAssets('after_mods', event => {
	// Sounds using the values below.
	// Namespace, consumer.
	event.sounds('example', sounds =>
		// Path, consumer.
		sounds.addSound('tap', sound =>
			sound.sound('minecraft:random/click').subtitle('example.single')))
})
```

## What it does

Creates an entry named `tap` in `example:sounds.json`. It references the click sound and subtitle key `example.single` from [English translations](../translations/translations.md). This generates a resource without registering new content.
