---
title: "Register an animatable item"
topic_id: addon.geckojs.item
kind: guide
addon_id: geckojs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.geckojs.item.example1
---

Requires [GeckoJS 2001forge-1.5.0](https://modrinth.com/mod/geckojs/version/xiAPrqOU).

`kubejs/startup_scripts/geckojs_item.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'animated_gem'` | The registry name for the new entry. |
| `type` | `'animatable'` | Selects the builder type. |

## Example

```javascript
// Register a new item at startup.
StartupEvents.registry('item', event => {
	// Use animated_gem as the item ID and animatable as its builder type.
	event.create('animated_gem', 'animatable')
})
```

## What it does

The integrated client recognizes `kubejs:animated_gem`. This registers the item only. Models and animations require separate assets.
