---
layout: wiki
title: "Set a font"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('text-font ' + Text.of('Diamond').font('minecraft:uniform').getStyle().getFont())
})
```

## What it does

Assigns the `minecraft:uniform` font to the text and reads the font ID from the style.
