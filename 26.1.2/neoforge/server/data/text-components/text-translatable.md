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
  - core.server.text-translate
  - core.server.text-icons-boolean
  - core.server.text-click-page
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Text.translatableWithFallback(key, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'example.missing'` | Translation key used to find the localized text. |
| `fallback` | `'Garden Hoe'` | Value used when the requested entry is missing. |

`Text.translatableWithFallback(key, fallback, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'example.missing'` | Translation key used to find the localized text. |
| `fallback` | `'Tool %s'` | Value used when the requested entry is missing. |
| `value` | `'Hoe'` | Value substituted into the translated message. |

Runs when the server finishes loading.

`Text.translatableWithFallback('example.missing', 'Garden Hoe')` Key, fallback.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-translatable ' +
			(Text.translatable('item.minecraft.diamond_hoe').string +
				' / ' +
				// Key, sender, message.
				Text.translatable('chat.type.text', 'Alex', 'Hello').string +
				' / ' +
				// Key, fallback.
				Text.translatableWithFallback('example.missing', 'Garden Hoe').string +
				' / ' +
				// Key, fallback, substitution.
				Text.translatableWithFallback('example.missing', 'Tool %s', 'Hoe').string)
	)
})
```

## What it does

Resolves the hoe name and formats a chat translation. The missing key uses the supplied fallback, including the `%s` argument in the last call. These strings were read in English.

For fixed wording without a translation key, see [create plain text](text-literal.md).
