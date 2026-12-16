---
layout: wiki
title: "Resolve a translation with translate"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-translate ' +
			(Text.translate('item.minecraft.diamond_hoe').getString() +
				' / ' +
				Text.translate('chat.type.text', 'Alex', 'Hello').getString() +
				' / ' +
				Text.translateWithFallback('example.missing', 'Garden Hoe').getString() +
				' / ' +
				Text.translateWithFallback('example.missing', 'Tool %s', 'Hoe').getString())
	)
})
```

## What it does

Resolves the hoe name and formats a chat translation. The missing key uses the supplied fallback, including the `%s` argument in the last call. These strings were read in English.
