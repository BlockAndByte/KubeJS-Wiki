---
title: Toggle obfuscated text
topic_id: core.server.text-obfuscated
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-obfuscated.example
section: Server scripts
related:
  - core.server.text-bold
  - core.server.text-italic
  - core.server.text-strikethrough
  - core.server.text-underlined
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).obfuscated()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |

`Text.of(value).obfuscated(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |
| `enabled` | `false` | Controls whether the characters appear scrambled. |

Call `.obfuscated()` to enable the style on a text component. Pass `false` to disable it. The example compares `style.obfuscated` on two labels.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const on = Text.of('Diamond').obfuscated()
	// Build the text component used below.
	const off = Text.of('Diamond').obfuscated(false)
	console.info(
		'text-obfuscated ' + (on.style.obfuscated + ' / ' + off.style.obfuscated)
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Diamond')` with `Text.of('Diamond').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Calling `.obfuscated()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
