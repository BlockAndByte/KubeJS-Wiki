---
title: "Register a shop hammer"
topic_id: addon.kubejs-diesel-generators.hammer
kind: guide
addon_id: kubejs-diesel-generators
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-diesel-generators.hammer.example1
---

Requires [KubeJS Diesel Generators 1.20.1-1.2.8](https://modrinth.com/mod/kubejs-diesel-generators/version/PXnsHEdn).

`kubejs/startup_scripts/kubejs-diesel-generators_hammer.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'shop_hammer'` | The registry name for the new entry. |
| `type` | `'cdg:hammer'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use shop_hammer as the item ID and cdg:hammer as the builder type.
	event.create('shop_hammer', 'cdg:hammer')
})
```

## What it does

The client recognized `kubejs:shop_hammer`.
