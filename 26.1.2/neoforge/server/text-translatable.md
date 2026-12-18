---
title: Resolve a translation with translatable
topic_id: core.server.text-translatable
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-translatable.example
section: Server scripts
related:
  - core.server.iterate-text-components
  - core.server.text-format-firework
  - core.server.text-translate
  - core.server.text-icons-boolean
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-translatable ' +
			(Text.translatable('item.minecraft.diamond_hoe').string +
				' / ' +
				Text.translatable('chat.type.text', 'Alex', 'Hello').string +
				' / ' +
				Text.translatableWithFallback('example.missing', 'Garden Hoe').string +
				' / ' +
				Text.translatableWithFallback('example.missing', 'Tool %s', 'Hoe').string)
	)
})
```

## What it does

Resolves the hoe name and formats a chat translation. The missing key uses the supplied fallback, including the `%s` argument in the last call. These strings were read in English.
