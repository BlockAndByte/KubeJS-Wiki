---
title: Resolve a translation with translate
topic_id: core.server.text-translate
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-translate.example
section: Server scripts
related:
  - core.server.text-translatable
  - core.server.text-icons-boolean
  - core.server.text-click-copy
  - core.server.iterate-text-components
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Text.translateWithFallback(key, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'example.missing'` | Translation key used to find the localized text. |
| `fallback` | `'Garden Hoe'` | Value used when the requested entry is missing. |

`Text.translateWithFallback(key, fallback, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'example.missing'` | Translation key used to find the localized text. |
| `fallback` | `'Tool %s'` | Value used when the requested entry is missing. |
| `value` | `'Hoe'` | Value substituted into the translated message. |

Runs when the server finishes loading.

`Text.translateWithFallback('example.missing', 'Garden Hoe')` Key, fallback.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-translate ' +
			(Text.translate('item.minecraft.diamond_hoe').string +
				' / ' +
				// Key, sender, message.
				Text.translate('chat.type.text', 'Alex', 'Hello').string +
				' / ' +
				// Key, fallback.
				Text.translateWithFallback('example.missing', 'Garden Hoe').string +
				' / ' +
				// Key, fallback, substitution.
				Text.translateWithFallback('example.missing', 'Tool %s', 'Hoe').string)
	)
})
```

## What it does

Resolves the hoe name and formats a chat translation. The missing key uses the supplied fallback, including the `%s` argument in the last call. These strings were read in English.
