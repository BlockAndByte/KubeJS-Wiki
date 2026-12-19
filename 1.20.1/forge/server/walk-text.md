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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/walk-text.js`

```javascript
// Walk a nested text component.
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

For A containing B containing C, `node.asIterable()` visited the parent first. Reading each component's string returned ABC, BC and C because the string includes descendants.
