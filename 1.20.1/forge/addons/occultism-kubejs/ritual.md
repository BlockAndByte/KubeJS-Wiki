---
title: "Register a ritual dummy item"
topic_id: addon.occultism-kubejs.ritual
kind: guide
addon_id: occultism-kubejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.occultism-kubejs.ritual.example1
---

Requires [Occultism KubeJS 1.20.1-1.0.0](https://modrinth.com/mod/occultism-kubejs/version/BhOa2fom).

`kubejs/startup_scripts/occultism-kubejs_ritual.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ritual_token'` | The registry name for the new entry. |
| `type` | `'occultism:ritual_dummy'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use ritual_token as the item ID and occultism:ritual_dummy as the builder type.
	event.create('ritual_token', 'occultism:ritual_dummy')
})
```

## What it does

The ritual dummy builder registers `kubejs:ritual_token`. This does not define a ritual.
