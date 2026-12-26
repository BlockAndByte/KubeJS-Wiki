---
title: Render and animate a custom living entity
topic_id: addon.entityjs.render-and-animate-a-custom-living-entity
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.render-and-animate-a-custom-living-entity.example
section: Addons
---

Put this example in `kubejs/startup_scripts/`. It uses the wyrm assets bundled with EntityJS.

## Syntax

`event.create(id, type).modelResource(callback).textureResource(callback).animationResource(callback).newGeoLayer(callback).addAnimationController(name, transitionTicks, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'visual_wyrm'` | Registry name for the new entry. |
| `type` | `'entityjs:living'` | Selects the builder type. |
| `modelResource.callback` | `() => { … }` | Selects the model resource to render. |
| `textureResource.callback` | `() => { … }` | Selects the texture applied to the model. |
| `animationResource.callback` | `() => { … }` | Selects the animation resource for the model. |
| `newGeoLayer.callback` | `layer => { … }` | Configures an additional layer on the animated model. |
| `name` | `'idle'` | Name that identifies this animation controller. |
| `transitionTicks` | `0` | Transition time between animations, in ticks. |
| `addAnimationController.callback` | `animation => { … }` | Evaluates the animation state for the controller. |

Use the model, texture and animation resources bundled in EntityJS 2.4.6. `.addAnimationController(name, transitionTicks, callback)` registers the idle controller. The callback loops the named animation.

## Example

```javascript
// Target the entity_type registry and use the callback to register entries.
StartupEvents.registry('entity_type', event => {
	// Register visual_wyrm with the settings below.
	event
		// ID, builder type.
		.create('visual_wyrm', 'entityjs:living')
		.modelResource(() => 'kubejs:geckolib/models/entity/wyrm.geo.json')
		.textureResource(() => 'kubejs:textures/entity/wyrm.png')
		.animationResource(() => 'kubejs:geckolib/animations/entity/wyrm.animation.json')
		.newGeoLayer(layer => layer.textureResource(() => 'minecraft:textures/block/red_wool.png'))
		// Name, translation ticks length, predicate.
		.addAnimationController('idle', 0, animation => {
			animation.thenLoop('idle')
			return true
		})
})
```

## What it does

After restarting, `/summon kubejs:visual_wyrm` spawns the wyrm. Its idle animation moves its tail, and the added layer renders with the red wool texture.

On a fresh animation controller, `thenWait(12)` added a twelve-tick pause. `thenPlayXTimes` with a count of three created three stages. A count of zero left the controller empty. Use `then` to build a sequence in order. These checks inspected controller state.

For armor layers, `setLegArmorBone` selected the right leg and `setFeetArmorBone` selected the right foot. Use the separate left and right setters to map both sides. `withArmorBoneMapping` cleared the previous mappings and used the supplied map.

The living, animated projectile and custom model checks resolved both the model and the animation above to `kubejs:entity/wyrm`. The texture kept its full `kubejs:textures/entity/wyrm.png` path.

`modelSize` takes height first and width second. Passing 1.25 and 0.75 produced those height and width scales on all three renderers. `shouldRenderAtSqrDistance` receives squared distance. For an eight-block cutoff, compare `distanceToPlayer` with 64.

In model and renderer factory callbacks, `getModelManager()` returned the same entity model set as `getModelSet()`. `getItemInHandRenderer()` and `getItemRenderer()` both returned the item model resolver. Use `bakeLayer` to obtain the parts of a model layer.
