---
title: Register a sound event
topic_id: core.startup.register-a-sound-event
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-a-sound-event.example
section: Startup scripts
related:
  - core.client.particle-textures
  - core.client.sound-definition
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_sound'` | Registry name for the new entry. |

## Example

```javascript
// Target the sound_event registry and use the callback to register entries.
StartupEvents.registry('sound_event', event => {
	// Register kubejs:audit_sound with the settings below.
	event.create('kubejs:audit_sound')
})
```

## What it does

Registers a sound event ID on the server. A sound asset is needed for playback.
