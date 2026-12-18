---
title: KubeCurios
topic_id: addon.kubecurios.overview
kind: addon
addon_id: kubecurios
folders:
  - server_scripts
  - startup_scripts
examples:
  - addon.kubecurios.overview.example
section: Addons
---

Installed version `1.3.4` on Minecraft 26.1.2 NeoForge.

Requires Curios API. If your mod list says **KubeJSCurios**, use [the KubeJSCurios guides](kubejs-curios.md) instead.

Folder `kubejs/startup_scripts/`

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:audit_ring with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_ring', 'kubecurios:curio').slot('ring')
})
```

## What it does

Registers a scripted Curios item with a ring slot declaration. The headless test checks the registered item class.

## Assign and validate the ring slot

Put this example in `kubejs/server_scripts/` alongside the startup item. It sets the whitelist validator and assigns the ring slot to players.

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('curios:curios/slots/ring', {
		order: 160,
		icon: 'curios:slot/empty_ring_slot',
		validators: ['kubecurios:whitelist']
	})
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('kubejs:curios/entities/audit_player_ring', {
		entities: ['minecraft:player'],
		slots: ['ring']
	})
})
```

The player slot lookup returns the ring slot. The validator accepts the scripted ring and rejects a stick. Adding `.attribute('minecraft:armor', 2, 'add_value')` to the startup builder supplies a +2 armor modifier when Curios queries the item.

## Handle equip and unequip callbacks

Put this ring registration in `kubejs/startup_scripts/`. Keep the slot configuration in the server script above.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tagged_ring with the settings below.
	event
		// ID, builder type.
		.create('kubejs:tagged_ring', 'kubecurios:curio')
		.slot('ring')
		.onEquip(ctx => ctx.entity().addTag('ring_equipped'))
		.onUnequip(ctx => ctx.entity().addTag('ring_unequipped'))
})
```

Use the ring slot setup above. The headless test invokes the item’s Curios callbacks and verifies both player tags. This checks the callbacks directly.

## Check whether a ring is equipped

Call `CuriosUtils.isEquipped(player, 'ring')` with the configured slot name. The headless test initializes the fake player’s Curios inventory, verifies that the helper is false with an empty slot, inserts the scripted ring and checks true, then clears it and checks false again.

## Set and clear a mob's target

`CuriosUtils.setAggro(mob, target)` sets a living target for a mob. `CuriosUtils.clearAggro(mob, target)` clears that target. The server test points a zombie at a nearby pig, reads the zombie's target, then checks that clearing the target leaves it empty.

## Run an active command with a cooldown

Add this to `kubejs/startup_scripts/` with the ring slot configured above.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:skill_ring with the settings below.
	event
		// ID, builder type.
		.create('kubejs:skill_ring', 'kubecurios:curio')
		.slot('ring')
		// Command, cooldown ticks.
		.onActiveCommand('audit_curio_skill_effect', 40)
})
```

Add the command to `kubejs/server_scripts/`.

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('audit_curio_skill_effect', event => {
	// Access the persistent data used by this example.
	const data = event.server.persistentData
	// data.putInt: key, value. data.getIntOr: key, fallback.
	data.putInt('audit_curio_skill_count', data.getIntOr('audit_curio_skill_count', 0) + 1)
})
```

Server-side activation runs the command once and starts a 40-tick cooldown. The test verifies that an immediate second request leaves the count unchanged and a request after the cooldown increments it.

## Change how an equipped ring looks

Use the ring slot setup above and put this script in `kubejs/startup_scripts/`.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register emerald_appearance_ring with the settings below.
	event
		// ID, builder type.
		.create('emerald_appearance_ring', 'kubecurios:curio')
		.slot('ring')
		.texture('minecraft:item/emerald')
		// Part, equipment asset.
		.armorAppearance('head', 'minecraft:iron')
		// Anchor, x, y, z, scale.
		.itemAppearance('right_arm', 0, 0.6, 0.3, 0.8)
})
```

While the ring is equipped, the player model shows an iron helmet and an emerald at the right arm. The slot’s visibility toggle hides both appearances while keeping the ring equipped.

## Combat filters

See [Distinguish damage tags from damage types](kubecurios-filter.md) for the fire tag and lava ID checks.

## Percentage display

The formatter displayed `−2.5` as `2.5%`, zero as `0%` and ten as `10%`.

[Source repository](https://github.com/Mxpea/kubecurios) · [All addons](index.md)
