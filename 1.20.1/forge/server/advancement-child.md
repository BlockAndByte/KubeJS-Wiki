---
title: "Add an advancement to a child list"
topic_id: core.server.advancement-child
kind: guide
folders:
  - server_scripts
examples:
  - core.server.advancement-child.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/advancement-child.js`

```javascript
// Add an advancement to a child list.
ServerEvents.loaded(event => {
	const s = event.server
	const root = s.getAdvancement('minecraft:story/root')
	const other = s.getAdvancement('minecraft:adventure/root')
	const before = root.children.size()
	const absent = !root.children.contains(other)
	root.addChild(other)
	const after = root.children.size()
	root.addChild(other)
	console.info(
		'CORE1201 tree ' +
			[
				absent,
				after - before,
				root.children.size() - after,
				root.children.contains(other),
				other.parent == null,
				other.hashCode() === s.getAdvancement('minecraft:adventure/root').hashCode()
			].join('/') +
			' END'
	)
})
```

## What it does

Calling `root.addChild(other)` twice added one child to the story root. The adventure root still had no parent after the call. This changes the child list in memory. It does not reassign the parent.
