---
title: "Register alchemical sulfur"
topic_id: addon.theurgy-kubejs.sulfur
kind: guide
addon_id: theurgy-kubejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.theurgy-kubejs.sulfur.example1
---

Requires [Theurgy KubeJS 1.20.1-1.1.0](https://modrinth.com/mod/theurgy-kubejs/version/LPIkHMSA).

`kubejs/startup_scripts/theurgy-kubejs_sulfur.js`

## Syntax

`event.create(id, type).sourceName(sourceName)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_sulfur'` | The registry name for the new entry. |
| `type` | `'theurgy:alchemical_sulfur'` | Selects the builder type. |
| `sourceName` | `'Stone'` | Display name of the source material. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use sample_sulfur as the item ID and theurgy:alchemical_sulfur as the builder type.
	event.create('sample_sulfur', 'theurgy:alchemical_sulfur').sourceName('Stone')
})
```

## What it does

The item lookup returned `kubejs:sample_sulfur`. Theurgy logged two accumulation recipe errors with and without the addon. This check covers item registration.
