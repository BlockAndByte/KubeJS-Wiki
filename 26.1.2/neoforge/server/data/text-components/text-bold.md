---
title: Toggle bold text
topic_id: core.server.text-bold
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-bold.example
section: Server scripts
related:
  - core.server.text-insertion
  - core.server.text-click-suggest
  - core.server.text-italic
  - core.server.text-obfuscated
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).bold()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |

`Text.of(value).bold(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |
| `enabled` | `false` | Enables or disables bold lettering. |

Call `.bold()` to enable the style on a text component. Pass `false` to disable it. The example compares `style.bold` on two labels.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const on = Text.of('Diamond').bold()
	// Build the text component used below.
	const off = Text.of('Diamond').bold(false)
	console.info('text-bold ' + (on.style.bold + ' / ' + off.style.bold))
})
```

## What it does

Calling `.bold()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
