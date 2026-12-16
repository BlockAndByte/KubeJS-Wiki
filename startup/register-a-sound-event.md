---
layout: wiki
title: "Register a sound event"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Register the content below during startup.
StartupEvents.registry('sound_event', event => {
	// Register kubejs:audit_sound with the settings below.
	event.create('kubejs:audit_sound')
})
```

## What it does

Registers a sound event ID on the server. A sound asset is needed for playback.
