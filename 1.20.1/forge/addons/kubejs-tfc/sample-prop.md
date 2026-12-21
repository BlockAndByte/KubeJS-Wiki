---
title: "Register a prospecting pick"
topic_id: addon.kubejs-tfc.sample-prop
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.sample-prop.example1
---

Requires [KubeJS TFC 1.3.6](https://modrinth.com/mod/kubejs-tfc/version/8SZRYO65).

`kubejs/startup_scripts/kubejs-tfc_sample-prop.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_prop'` | The registry name for the new entry. |
| `type` | `'tfc:propick'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use sample_prop as the item ID and tfc:propick as the builder type.
	event.create('sample_prop', 'tfc:propick')
})
```

## What it does

The client recognized `kubejs:sample_prop` after startup. This check covers item registration.
