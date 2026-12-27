---
title: "Read the JSON of a component"
topic_id: core.server.component-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.component-json.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/component-json.js`

## Syntax

`node.toJson()`

Serializes the component tree. Convert the result to a string before parsing it.

## Example

```javascript
// Read the JSON of a component.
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

Parsing `String(node.toJson())` preserved A as the root text and B in the first entry of the extra array.
