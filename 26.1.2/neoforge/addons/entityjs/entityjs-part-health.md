---
title: Control damage to a multipart entity
topic_id: addon.entityjs.entityjs-part-health
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-part-health.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

The first player tick after a script reload prints both measurements to the server log. No mob is spawned.

## Syntax

`onPartHurt(callback)` intercepts damage to the part. Calling `EntityJSUtils.superCall()` inside the callback lets the default handling run.

## Example

```javascript
// Measure one point of generic damage on a temporary cow part.
function partDamage(level, passThrough) {
	// Load the EntityJS part builder and entity classes.
	const Builder = Java.loadClass('net.liopyu.entityjs.builders.nonliving.entityjs.PartBuilder')
	// Use a detached part so nothing is added to the world.
	const Part = Java.loadClass('net.liopyu.entityjs.entities.nonliving.entityjs.PartEntityJS')
	// Create the parent cow.
	const cow = level.createEntity('minecraft:cow')
	// Forward damage only during the second check.
	const builder = new Builder().onPartHurt(context => {
		if (passThrough) EntityJSUtils.superCall()
	})
	// Attach the damage handler to the part.
	// Parent, part name, width, height, builder.
	const part = new Part(cow, 'test', 1, 1, builder)
	try {
		// Measure the change in the parent cow's health.
		let before = cow.health
		// Level, damage source, amount.
		part.hurtServer(level, level.damageSources().generic(), 1)
		return before - cow.health
	} finally {
		part.discard()
		cow.discard()
	}
}

// Run once on the first player tick after scripts load.
let partResult = ''
// Measure both hit paths once, on the first player tick.
PlayerEvents.tick(event => {
	if (partResult !== '') return
	partResult = 'running'
	// Level, test flag.
	partResult = partDamage(event.level, false) + '/' + partDamage(event.level, true)
	console.info('Part health lost ' + partResult)
})
```

## What it does

The parent lost zero health when the handler intercepted the hit. It lost one health point when the handler called `EntityJSUtils.superCall()`.

## Issues

> For a detached cow part hit with one point of generic damage, the `PartBuilder.isInvulnerableTo` predicate was never called. Both settings let the damage reach the parent. Use `onPartHurt` to intercept this hit.
