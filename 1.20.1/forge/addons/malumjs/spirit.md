---
title: "Register a spirit item"
topic_id: addon.malumjs.spirit
kind: guide
addon_id: malumjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.malumjs.spirit.example1
---

Requires [MalumJS 0.8.0](https://www.curseforge.com/minecraft/mc-mods/malumjs/files/10266457).

`kubejs/startup_scripts/malumjs_spirit.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'echo_spirit'` | The registry name for the new entry. |
| `type` | `'malum:spirit'` | Selects the builder type. |

## Example

```javascript
// Register a spirit item at startup.
StartupEvents.registry('item', event => {
	// Use echo_spirit for the item ID and malum:spirit for its type.
	event.create('echo_spirit', 'malum:spirit')
})
```

## What it does

The item lookup returned `kubejs:echo_spirit`. With and without MalumJS, Malum logged an invalid asset path and nine JEED recipe errors. The check covered item registration.
