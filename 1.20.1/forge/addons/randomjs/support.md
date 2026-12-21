---
title: "Require a stone base"
topic_id: addon.randomjs.support
kind: guide
addon_id: randomjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.randomjs.support.example1
---

Requires [RandomJS 1.0.0-A](https://modrinth.com/mod/randomjs/version/Ra4rZuly).

`kubejs/startup_scripts/randomjs_support.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:stone_marker'` | The registry name for the new entry. |
| `type` | `'super_block'` | Selects the builder type. |

Builder calls in order — `.surviveType('custom')`, `.customSurviveRule({ setBelowBlock: ['minecraft:stone'] })`.

## Example

```javascript
// Add a block that needs a stone base.
StartupEvents.registry('block', event => {
	// Set the block ID and select the RandomJS builder.
	event.create('example:stone_marker', 'super_block')
		.surviveType('custom')
		.customSurviveRule({ setBelowBlock: ['minecraft:stone'] })
})
```

## What it does

The marker stays in place on stone. Replacing the block below it with dirt removes the marker.
