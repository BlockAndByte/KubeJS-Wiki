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

`kubejs/server_scripts/advancement-child.js`

## Syntax

`root.addChild(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `other` | Child to attach to this parent. |

`root.addChild(other)` edits the child collection on a loaded advancement. Use a test world because the script changes the live tree.

## Example

```javascript
// Add an advancement to a child list.
ServerEvents.loaded(event => {
	// Read the server advancement tree.
	const s = event.server
	// Choose the story root.
	const root = s.getAdvancement('minecraft:story/root')
	// Select a second root.
	const other = s.getAdvancement('minecraft:adventure/root')
	// Count the original children.
	const before = root.children.size()
	// Check the second root is absent.
	const absent = !root.children.contains(other)
	root.addChild(other)
	// Count after the first addition.
	const after = root.children.size()
	root.addChild(other)
	console.info(
		'tree ' +
			[
				absent,
				after - before,
				root.children.size() - after,
				root.children.contains(other),
				other.parent == null,
				other.hashCode() === s.getAdvancement('minecraft:adventure/root').hashCode()
			].join('/')
	)
})
```

## What it does

Calling `root.addChild(other)` twice added one child to the story root. The adventure root still had no parent after the call. This changes the child list in memory. It does not reassign the parent.
