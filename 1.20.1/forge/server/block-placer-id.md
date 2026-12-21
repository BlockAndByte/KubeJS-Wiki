---
title: "Identify who placed a custom block"
topic_id: core.server.block-placer-id
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.block-placer-id.example1
  - core.server.block-placer-id.example2
---

> Use an isolated test world.

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-placer-id.js`

## Syntax

`stack.useOn(context)` places the block using the Forge test player. Inspect the block entity metadata after placement.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Prepare the startup bindings for this example.
	event.create('record_box').blockEntity(info => info.inventory(2, 2, 'minecraft:stick'))
})
```

`kubejs/server_scripts/block-placer-id.js`

```javascript
// Identify who placed a custom block.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Create the Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)

	// Identify who placed a custom block.
	const b = l.getBlock(3, 81, 3)
	// Choose the supporting block.
	const base = b.down
	base.set('minecraft:sandstone')
	// Identify who placed a custom block.
	p.setPositionAndRotation(3.5, 81, 1.5, 0, 45)
	// Select the main hand.
	const Hand = Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND
	// Load the item use context.
	const Context = Java.loadClass('net.minecraft.world.item.context.UseOnContext')
	// Load the block hit type.
	const Hit = Java.loadClass('net.minecraft.world.phys.BlockHitResult')
	// Load the position vector.
	const Vec = Java.loadClass('net.minecraft.world.phys.Vec3')
	// Target the top face.
	const up = Java.loadClass('net.minecraft.core.Direction').UP
	// Prepare the registered box.
	const stack = Item.of('kubejs:record_box')
	// Select the hand and give it the specified stack.
	p.setItemInHand(Hand, stack)
	// Place the box as the test player.
	const result = stack.useOn(
		// Identify who placed a custom block.
		new Context(p, Hand, new Hit(new Vec(3.5, 81, 3.5), up, base.pos, false))
	)
	b.clearCache()
	// Read the placed block entity.
	const be = b.entity
	// Identify who placed a custom block.
	const control = l.getBlock(6, 81, 3)
	control.set('kubejs:record_box')
	// Save its full metadata.
	const saved = be.saveWithFullMetadata()

	console.info(
		'owner ' +
			[
				result.consumesAction(),
				b.id,
				be.placerId.equals(p.uuid),
				saved.getUUID('placer').equals(p.uuid),
				control.entity.placerId == null
			].join('/')
	)
	console.info(
		'inventory ' +
			[
				be.attachments.length,
				be.inventory.slots,
				b.inventory == null,
				be.attachments[0] === be.inventory,
				p.getInventory().isEmpty()
			].join('/')
	)
})
```

## What it does

For a custom block with a block entity, placement with a Forge test player stored its UUID in `block.entity.placerId` and in the saved `placer` tag. Setting the same block directly left `placerId` null.
