---
title: Make husks burn in daylight
topic_id: addon.entityjs.entityjs-daylight
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-daylight.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

The vanilla daylight tag lets you change which mobs burn in the sun. Reload the scripts and watch a husk without a helmet under open sky in clear daylight.

## Syntax

`event.add(tag, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'minecraft:burn_in_daylight'` | The tag to change. |
| `entry` | `'minecraft:husk'` | The entry to include in the tag. |

## Example

```javascript
// Change the entity types affected by daylight.
// Registry, tag callback.
ServerEvents.tags('entity_type', event => {
	// Give husks the same daylight vulnerability as zombies.
	// Tag ID, entity type.
	event.add('minecraft:burn_in_daylight', 'minecraft:husk')
})
```

## What it does

The husk joined the daylight tag and caught fire. The zombie still burned and the cow stayed unlit. Removing this script and reloading restored the husk’s original behavior.

## Issues

> With EntityJS 2.4.6, the `isSunBurnTick` callbacks on two custom skeleton types never ran. Both tagged types burned, even with opposite callback settings. An untagged custom skeleton did not burn.
