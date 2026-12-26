---
title: "Add an English language entry"
topic_id: core.client.language-entry
kind: guide
folders:
  - client_scripts
examples:
  - core.client.language-entry.example1
---

Save this in `kubejs/client_scripts/language-entry.js`. Restart Minecraft.

## Syntax

`event.add(namespace, key, text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `namespace` | `'kubejs'` | Namespace that owns the entry. |
| `key` | `'test.forge.hello'` | Translation key used to find the localized text. |
| `text` | `'Verified'` | Text to display. |

`event.add(namespace, key, text)` adds one translation in the language selected by `ClientEvents.lang`.

## Example

```javascript
// Choose the en_us locale and register its callback.
ClientEvents.lang('en_us', event => {
	// Supply the namespace, translation key and displayed text.
	event.add('kubejs', 'test.forge.hello', 'Verified')
})
```

## What it does

The English client resolved `test.forge.hello` to `Verified`. Save this in the client installation and restart Minecraft. The two-argument form accepted a translation key and its English text. The three-argument form also accepted a namespace before the key. Both labels resolved when the client loaded.

## Issues

> Calling `event.addLang()` inside `ClientEvents.highPriorityAssets` logged an error and left the key untranslated. Use the language event shown here.
