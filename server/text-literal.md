---
layout: wiki
title: "Create plain text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-literal ' +
			(Text.of('Hoe').string +
				' / ' +
				Text.string('Hoe').string +
				' / ' +
				Text.literal('Hoe').string +
				' / ' +
				Text.ofString('Hoe').string +
				' / ' +
				Text.isEmpty(Text.empty()))
	)
})
```

## What it does

All four constructors returned text reading **Hoe**. `Text.isEmpty` recognized the empty component.
