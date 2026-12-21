---
title: "Register a sieve mesh"
topic_id: addon.kubejs-ex-deorum.sieve-mesh
kind: guide
addon_id: kubejs-ex-deorum
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-ex-deorum.sieve-mesh.example1
---

Requires [ExDeorumKJS 2001.1.0.1](https://www.curseforge.com/minecraft/mc-mods/kubejs-ex-deorum/files/9796019).

`kubejs/startup_scripts/kubejs-ex-deorum_sieve-mesh.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sieve_mesh'` | The registry name for the new entry. |
| `type` | `'exdeorum:mesh'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use sieve_mesh as the item ID and exdeorum:mesh as the builder type.
	event.create('sieve_mesh', 'exdeorum:mesh')
})
```

## What it does

The client recognized `kubejs:sieve_mesh` after startup. This check covers item registration.
