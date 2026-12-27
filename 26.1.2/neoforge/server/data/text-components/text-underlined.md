---
title: Toggle underlined text
topic_id: core.server.text-underlined
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-underlined.example
section: Server scripts
related:
  - core.server.text-obfuscated
  - core.server.text-strikethrough
  - core.server.text-iterate
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).underlined()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |

`Text.of(value).underlined(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |
| `enabled` | `false` | Controls the line beneath the text. |

Call `.underlined()` to enable the style on a text component. Pass `false` to disable it. The example compares `style.underlined` on two labels.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const on = Text.of('Diamond').underlined()
	// Build the text component used below.
	const off = Text.of('Diamond').underlined(false)
	console.info(
		'text-underlined ' + (on.style.underlined + ' / ' + off.style.underlined)
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Diamond')` with `Text.of('Diamond').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Calling `.underlined()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
