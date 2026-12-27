---
title: Walk a sequence of components
topic_id: core.server.text-iterate
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-iterate.example
section: Server scripts
related:
  - core.server.text-strikethrough
  - core.server.text-underlined
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`line.forEach(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `part => { … }` | Runs once per element in the collection. |

`line.forEach(callback)` visits the root and its sibling. Reading `part.string` at the root includes the sibling text.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('A').append(Text.of('B'))
	// Set the initial parts value.
	const parts = []
	line.forEach(part => parts.push(part.string))
	console.info('text-iterate ' + parts.join(', '))
})
```

For bold gold text with italics turned off, replace `Text.of('A')` with `Text.of('A').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Visits the root and then its sibling. The root’s `.string` already includes the sibling, so the log reads `AB, B`.
