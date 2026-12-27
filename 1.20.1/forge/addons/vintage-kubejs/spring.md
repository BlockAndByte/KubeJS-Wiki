---
title: "Register a spring"
topic_id: addon.vintage-kubejs.spring
kind: guide
addon_id: vintage-kubejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.vintage-kubejs.spring.example1
---

Requires [Vintage KubeJS 1.20.1-1.0.0rc-2](https://modrinth.com/mod/vintage-kubejs/version/TUKYnKui).

`kubejs/startup_scripts/vintage-kubejs_spring.js`

The tested setup used Create 0.5.1.j, KubeJS Create 2001.2.5-build.2, Vintage Improvements 0.2.0.3 and JEI 15.75.0.244. Create 6.0.8 failed during startup.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'fine_spring'` | The registry name for the new entry. |
| `type` | `'vintageimprovements:spring'` | Selects the builder type. |

## Example

```javascript
// Register a spring at startup.
StartupEvents.registry('item', event => {
	// Supply the item path and Vintage Improvements spring builder type.
	event.create('fine_spring', 'vintageimprovements:spring')
})
```

## What it does

The item lookup returned `kubejs:fine_spring`. For a visible inventory icon, append `.texture('minecraft:item/iron_nugget')` to the `event.create(...)` call. The spring still registered and the missing texture warning disappeared.
