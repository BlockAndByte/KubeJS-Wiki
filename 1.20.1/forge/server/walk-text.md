---
title: "Walk a nested text component"
topic_id: core.server.walk-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.walk-text.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/walk-text.js`

## Syntax

`node.asIterable().forEach(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `x => { … }` | Runs once per element in the collection. |

`node.asIterable()` visits nested components. Each component’s string includes its descendants.

## Example

```javascript
// Walk a nested text component.
ServerEvents.loaded(event => {
	// Nest B and C under A.
	const node = Text.of('A').append(Text.of('B').append(Text.of('C')))
	// Collect the text from each component.
	const found = []
	node.asIterable().forEach(x => found.push(x.string))
	// Read the raw component.
	const raw = node.rawComponent()
	// Compare the alternative accessor.
	const other = node.component()
	// Copy the component before appending D.
	const copy = node.rawCopy()
	copy.append(Text.of('D'))
	// Parse the serialized tree.
	const parsed = JSON.parse(String(node.toJson()))
	console.info(
		'walk ' + [found.join(','), node.string, copy.string].join('/')
	)
	console.info(
		'parts ' +
			[parsed.text, parsed.extra[0].text, raw.string, other.string].join('/')
	)
})
```

For bold gold text with italics turned off, replace `Text.of('A')` with `Text.of('A').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

For A containing B containing C, `node.asIterable()` visited the parent first. Reading each component's string returned ABC, BC and C because the string includes descendants. The Minecraft method `toFlatList()` returned the individual pieces A and B. Passing a red base style colored A red and preserved the explicit blue on B. `visit` accepted a callback for text alone or a callback for style and text followed by the base style. Returning a Java `Optional` containing B selected that piece. Calling `plainCopy()` kept just the root text. Its sibling list was empty and its original red color was gone. Use `getString(limit)` to cap the combined text across child components. With Diamond and Hoe joined by a space, a limit of nine produced `Diamond H`. Zero produced empty text and 99 kept the full name. Direct iteration over Oak with a child containing a space and Stick yielded the combined text first and the child second. Appending to a copy left the original unchanged. The visual sequence for Oak contained character codes 79, 97 and 107.
