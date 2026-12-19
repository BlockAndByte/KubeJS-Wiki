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

Look for `CORE1201` in the log to find the values printed by the script.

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
		'CORE1201 walk ' + [found.join(','), node.string, copy.string].join('/') + ' END'
	)
	console.info(
		'CORE1201 parts ' +
			[parsed.text, parsed.extra[0].text, raw.string, other.string].join('/') +
			' END'
	)
})
```

## What it does

Parsing `String(node.toJson())` preserved A as the root text and B in the first entry of the extra array.
