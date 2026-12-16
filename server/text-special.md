---
layout: wiki
title: "Build dynamic text components"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial parts value.
	const parts = [
		Text.keybind('key.jump'),
		Text.score('Alex', 'points'),
		Text.selector('@a'),
		Text.selector('@a', ', ')
	]
	console.info('text-special ' + parts.map(part => part.getContents().toString()).join(' / '))
})
```

## What it does

Builds a jump-key component, a score reference and two selectors. The log inspects their definitions. It does not resolve player names or look up a score.
