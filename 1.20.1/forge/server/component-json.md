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

```javascript
// Read the JSON of a component.
ServerEvents.loaded(event => {
	const node = Text.of('A').append(Text.of('B').append(Text.of('C')))
	const found = []
	node.asIterable().forEach(x => found.push(x.string))
	const raw = node.rawComponent()
	const other = node.component()
	const copy = node.rawCopy()
	copy.append(Text.of('D'))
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

## What it does

Parsing `String(node.toJson())` preserved A as the root text and B in the first entry of the extra array.
