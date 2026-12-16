---
layout: wiki
title: "Generate a sound definition"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Handle ClientEvents.generateAssets with the callback below.
ClientEvents.generateAssets('after_mods', event => {
	// Sounds using the values below.
	event.sounds('example', sounds =>
		sounds.addSound('tap', sound =>
			sound.sound('minecraft:random/click').subtitle('example.single')))
})
```

## What it does

Creates an entry named `tap` in `example:sounds.json`. It references the click sound and subtitle key `example.single` from [English translations](translations.md). This generates a resource without registering new content.
