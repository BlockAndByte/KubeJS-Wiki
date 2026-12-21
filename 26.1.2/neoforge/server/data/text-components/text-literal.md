---
title: Create plain text
topic_id: core.server.text-literal
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-literal.example
section: Server scripts
related:
  - core.server.text-click-file
  - core.server.text-lore
  - core.server.text-tag
  - core.server.text-icons-space
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Text.string('Hoe')`

## Example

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
