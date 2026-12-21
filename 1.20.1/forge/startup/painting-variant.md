---
title: "Register a painting variant"
topic_id: core.startup.painting-variant
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.painting-variant.example1
---

Save this in `kubejs/startup_scripts/painting-variant.js`. Restart the server.

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.width(32)`, `.height(16)`.

## Example

```javascript
// Select the painting variant registry and supply a builder callback.
StartupEvents.registry('painting_variant', event => {
	// Create the variant and set its dimensions.
	event.create('landscape').width(32).height(16)
})
```

## What it does

The painting variant stored width 32 and height 16. This checks the dimensions only. No texture is included.
