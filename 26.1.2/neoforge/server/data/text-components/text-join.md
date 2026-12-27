---
title: Join text components
topic_id: core.server.text-join
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-join.example
section: Server scripts
related:
  - core.server.text-icons-space
  - core.server.text-structure
  - core.server.text-click-page
  - core.server.iterate-text-components
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.join(first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `Text.of('A')` | First value passed to `join`. |
| `second` | `Text.of('B')` | Second value passed to `join`. |

`Text.joinSep(separator, components)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `separator` | `', '` | Text placed between adjacent components. |
| `components` | `[Text.of('Diamond'), Text.of('Stick')]` | Components to combine in the supplied order. |

`Text.join(first, second)` puts two components side by side. `Text.joinSep(separator, components)` takes the separator followed by an array of text components.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-join ' +
			// Text, second text.
			(Text.join(Text.of('A'), Text.of('B')).string +
				' / ' +
				// Separator, texts.
				Text.joinSep(', ', [Text.of('Diamond'), Text.of('Stick')]).string)
	)
})
```

For bold gold text with italics turned off, replace `Text.of('A')` with `Text.of('A').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

`join` joins adjacent components. `joinSep` inserts a separator between components.

## Issues

> Passing an array of plain strings to `joinSep` caused a component conversion error. Wrap each entry with `Text.of` as shown.
