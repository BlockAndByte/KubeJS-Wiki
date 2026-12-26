---
title: "Name the stripped variant of a log"
topic_id: addon.kubejs-tfc.name-the-stripped-variant-of-a-log
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.name-the-stripped-variant-of-a-log.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_name-the-stripped-variant-of-a-log.js`. Restart Minecraft.

## Syntax

`log.stripped(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:bare_grove_log'` | Identifies the entry. |
| `callback` | `stripped => { … }` | Configures the stripped form of this wood. |

`stripped(id, callback)` configures a named block. `stripped(callback)` appends `_stripped` to the log ID.

## Example

```javascript
// Give a log a custom ID for its stripped variant.
StartupEvents.registry('block', event => {
	// Supply the log ID and TFC log builder.
	const log = event.create('kubejs:grove_log', 'tfc:log')
	// Name the stripped variant and set its hardness.
	log.stripped('kubejs:bare_grove_log', stripped => stripped.hardness(3))
})
```

## What it does

The named variant had hardness 3. The control used the default suffix and had hardness 2. This verifies registration without using an axe.
