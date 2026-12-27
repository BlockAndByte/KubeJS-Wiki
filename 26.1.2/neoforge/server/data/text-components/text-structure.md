---
title: Inspect styled text and siblings
topic_id: core.server.text-structure
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-structure.example
section: Server scripts
related:
  - core.server.text-tag
  - core.server.text-icons-space
  - core.server.text-join
  - core.server.text-click-page
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`line.hasStyle()`

`line.hasSiblings()`

`.hasStyle()` checks formatting. `.hasSiblings()` checks for appended components. Read `.empty` for the empty flag.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('A').blue().append(Text.of('B'))
	console.info(
		'text-structure ' + (line.hasStyle() + ' / ' + line.hasSiblings() + ' / ' + line.empty)
	)
})
```

For bold gold text with italics turned off, replace `Text.of('A')` with `Text.of('A').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The component has a blue style, has a sibling after `append`, and is nonempty.
