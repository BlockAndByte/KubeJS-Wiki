---
title: "Register a sound event"
topic_id: core.startup.sound-event
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.sound-event.example1
---

Save this in `kubejs/startup_scripts/sound-event.js`. Restart the server.

## Syntax

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'bell_test'` | Registry name for the new entry. |

## Example

```javascript
// Select the sound event registry and supply a builder callback.
StartupEvents.registry('sound_event', event => {
	// Register a sound event ID.
	event.create('bell_test')
})
```

## What it does

The sound registry contained `kubejs:bell_test`. This registers the event ID only. No sound file is included.
