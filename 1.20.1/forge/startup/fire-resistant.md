---
title: "Protect a dropped item from fire"
topic_id: core.startup.fire-resistant
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fire-resistant.example1
---

Save this in `kubejs/startup_scripts/fire-resistant.js`. Restart the server.

## Syntax

`event.create(id).fireResistant()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ember_token'` | Registry name for the new entry. |

`event.create(id).fireResistant(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'iron_token'` | Registry name for the new entry. |
| `enabled` | `true` | Controls whether the item resists fire damage. |

## Example

```javascript
// Register three items with different fire protection settings.
StartupEvents.registry('item', event => {
	// Protect the dropped ember token from fire.
	event.create('ember_token').fireResistant()
	// Enable the same protection explicitly for the iron token.
	event.create('iron_token').fireResistant(true)
	// Leave the paper token vulnerable to fire.
	event.create('paper_token').fireResistant(false)
})
```

## What it does

The ember and iron tokens both survived 50 ticks in lava. Calling `fireResistant()` has the same effect as passing `true`. The paper token used `false` and was destroyed.
