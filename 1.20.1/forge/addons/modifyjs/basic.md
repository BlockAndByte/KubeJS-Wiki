---
title: "Register a renderable item"
topic_id: addon.modifyjs.basic
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.modifyjs.basic.example1
---

Requires [ModifyJS 1.1.0.2-fix0.7](https://modrinth.com/mod/modifyjs/version/RRehGXwz).

`kubejs/startup_scripts/modifyjs_basic.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:badge'` | The registry name for the new entry. |
| `type` | `'render_basic'` | Selects the builder type. |

Builder calls in order — `.maxStackSize(12)`.

## Example

```javascript
// Register an item with a custom rendering builder.
StartupEvents.registry('item', event => {
	// Use the badge ID with the basic render type.
	event.create('example:badge', 'render_basic').maxStackSize(12)
})
```

## What it does

The basic builder registered a badge with a stack limit of twelve. The example does not supply a custom model.
