---
title: "Inspect the axolotl builder"
topic_id: addon.entityjs.inspect-the-axolotl-builder
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.inspect-the-axolotl-builder.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_inspect-the-axolotl-builder.js`. Restart Minecraft.

## Syntax

`new Axolotl(id)` creates a detached builder.

## Example

```javascript
// Check the axolotl builder ID without registering or spawning anything.
ServerEvents.loaded(event => {
	// Load the EntityJS axolotl builder.
	const Axolotl = Java.loadClass('net.liopyu.entityjs.builders.living.vanilla.AxolotlJSBuilder')
	// Give the test builder a distinct ID.
	const builder = new Axolotl('kubejs:test_axolotl')
	console.info('Builder ID: ' + builder.id)
})
```

## What it does

A detached builder stored the requested ID. It did not create a registered entity type.
