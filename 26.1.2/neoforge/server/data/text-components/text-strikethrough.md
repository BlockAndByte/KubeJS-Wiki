---
title: Toggle strikethrough text
topic_id: core.server.text-strikethrough
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-strikethrough.example
section: Server scripts
related:
  - core.server.text-italic
  - core.server.text-obfuscated
  - core.server.text-underlined
  - core.server.text-iterate
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).strikethrough()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |

`Text.of(value).strikethrough(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |
| `enabled` | `false` | Controls the line through the text. |

Call `.strikethrough()` to enable the style on a text component. Pass `false` to disable it. The example compares `style.strikethrough` on two labels.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const on = Text.of('Diamond').strikethrough()
	// Build the text component used below.
	const off = Text.of('Diamond').strikethrough(false)
	console.info(
		'text-strikethrough ' +
			(on.style.strikethrough + ' / ' + off.style.strikethrough)
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Diamond')` with `Text.of('Diamond').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Calling `.strikethrough()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
