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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/block-placer-id.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	// Prepare the startup bindings for this example.
	event.create('record_box').blockEntity(info => info.inventory(2, 2, 'minecraft:stick'))
})
```

`kubejs/server_scripts/block-placer-id.js`

```javascript
// Identify who placed a custom block.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)

	// Identify who placed a custom block.
	const b = l.getBlock(3, 81, 3)
	const base = b.down
	base.set('minecraft:sandstone')
	// Identify who placed a custom block.
	p.setPositionAndRotation(3.5, 81, 1.5, 0, 45)
	const Hand = Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND
	const Context = Java.loadClass('net.minecraft.world.item.context.UseOnContext')
	const Hit = Java.loadClass('net.minecraft.world.phys.BlockHitResult')
	const Vec = Java.loadClass('net.minecraft.world.phys.Vec3')
	const up = Java.loadClass('net.minecraft.core.Direction').UP
	const stack = Item.of('kubejs:record_box')
	// Pass the hand and item stack.
	p.setItemInHand(Hand, stack)
	const result = stack.useOn(
		// Identify who placed a custom block.
		new Context(p, Hand, new Hit(new Vec(3.5, 81, 3.5), up, base.pos, false))
	)
	b.clearCache()
	const be = b.entity
	// Identify who placed a custom block.
	const control = l.getBlock(6, 81, 3)
	control.set('kubejs:record_box')
	const saved = be.saveWithFullMetadata()

	console.info(
		'CORE1201 owner ' +
			[
				result.consumesAction(),
				b.id,
				be.placerId.equals(p.uuid),
				saved.getUUID('placer').equals(p.uuid),
				control.entity.placerId == null
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 inventory ' +
			[
				be.attachments.length,
				be.inventory.slots,
				b.inventory == null,
				be.attachments[0] === be.inventory,
				p.getInventory().isEmpty()
			].join('/') +
			' END'
	)
})
```

## What it does

For a custom block with a block entity, placement with a Forge test player stored its UUID in `block.entity.placerId` and in the saved `placer` tag. Setting the same block directly left `placerId` null.
