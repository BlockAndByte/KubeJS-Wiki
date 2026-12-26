---
title: "Register alchemical niter"
topic_id: addon.theurgy-kubejs.niter
kind: guide
addon_id: theurgy-kubejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.theurgy-kubejs.niter.example1
---

Requires [Theurgy KubeJS 1.20.1-1.1.0](https://modrinth.com/mod/theurgy-kubejs/version/LPIkHMSA).

`kubejs/startup_scripts/theurgy-kubejs_niter.js`

## Syntax

`event.create(id, type).sourceName(sourceName)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_niter'` | The registry name for the new entry. |
| `type` | `'theurgy:alchemical_niter'` | Selects the builder type. |
| `sourceName` | `'Stone'` | Display name of the source material. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use sample_niter as the item ID and theurgy:alchemical_niter as the builder type.
	event.create('sample_niter', 'theurgy:alchemical_niter').sourceName('Stone')
})
```

## What it does

The item lookup returned `kubejs:sample_niter`. Theurgy logged two accumulation recipe errors with and without the addon. This check covers item registration.
