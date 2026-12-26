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

`event.create(id, type).surviveType(surviveType).customSurviveRule(customSurviveRule)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:stone_marker'` | The registry name for the new entry. |
| `type` | `'super_block'` | Selects the builder type. |
| `surviveType` | `'custom'` | Selects the survival rule for the block. |
| `customSurviveRule` | `{ setBelowBlock: ['minecraft:stone'] }` | Conditions the block must satisfy to stay in place. |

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
