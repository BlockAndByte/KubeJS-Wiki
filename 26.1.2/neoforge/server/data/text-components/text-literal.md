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

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Text.of(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `'Hoe'` | Supplies the text KubeJS converts into a component. |

`Text.string(string)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `string` | `'Hoe'` | Sets the literal text shown to the reader. |

`Text.literal(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Hoe'` | Uses the characters as written, without looking up a translation. |

`Text.ofString(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Hoe'` | Creates a text component from this string. |

`Text.empty()` creates an empty component. The example passes that result to the check below.

`Text.isEmpty(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `Text.empty()` | Selects the component to check for empty content. |

The `.string` property reads the plain text from each component.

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

For bold gold text with italics turned off, replace `Text.of('Hoe')` with `Text.of('Hoe').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

All four calls returned text reading **Hoe**. `Text.isEmpty` recognized the empty component.

For a name that depends on a translation key, see [resolve a translation](text-translatable.md).
