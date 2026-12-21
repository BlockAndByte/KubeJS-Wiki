---
title: Save and restore fluid data with NBT
topic_id: core.server.fluid-codec
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-codec.example
section: Server scripts
related:
  - core.server.fluid-read-token
  - core.server.fluid-threshold
  - core.server.fluid-sized
  - core.server.fluid-test
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click packed mud with your main hand and check the server log.

## Syntax

`value.toNBT()` encodes the stack. `value.codec.parse(registryOps, nbt)` takes the server’s serialization context first and the encoded stack second.

## Example

```javascript
// Run the example when a player right-clicks packed mud.
// Match minecraft:packed_mud, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:packed_mud', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Select the NBT format.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	// Include the server registries when decoding.
	const registryOps = event.server.registryAccess().createSerializationContext(ops)
	// Encode a value and read it back through its codec.
	// Decode the stack using the registry context and its NBT data.
	const roundtrip = value => value.codec.parse(registryOps,value.toNBT()).orThrow
	// Create named water.
	// Fluid ID, amount in mB, components.
	const source = Fluid.of('minecraft:water',500,{'minecraft:custom_name':'Spring Water'})
	// Restore the saved water.
	const copy = roundtrip(source)
	console.info('RESULT fluidencoding.fluid ' + [copy.id,copy.getAmount(),copy.get('minecraft:custom_name').string].join('/'))
	console.info('RESULT fluidencoding.display ' + [source,copy].map(s => s.hoverName.string).join('/'))
	copy.setAmount(250)
	console.info('RESULT fluidencoding.source ' + source.getAmount())
})
```

## What it does

The restored stack holds 500 units and retains the custom name Spring Water. Both hover names still read Water. Changing the restored amount leaves the original at 500.
