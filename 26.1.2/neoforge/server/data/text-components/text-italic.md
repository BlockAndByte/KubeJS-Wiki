---
title: Toggle italic text
topic_id: core.server.text-italic
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-italic.example
section: Server scripts
related:
  - core.server.text-click-suggest
  - core.server.text-bold
  - core.server.text-obfuscated
  - core.server.text-strikethrough
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).italic()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |

`Text.of(value).italic(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |
| `enabled` | `false` | Enables or disables italic lettering. |

Call `.italic()` to enable the style on a text component. Pass `false` to disable it. The example compares `style.italic` on two labels.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const on = Text.of('Diamond').italic()
	// Build the text component used below.
	const off = Text.of('Diamond').italic(false)
	console.info('text-italic ' + (on.style.italic + ' / ' + off.style.italic))
})
```

## What it does

Calling `.italic()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
