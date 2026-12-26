---
title: "Map armor bones to equipment slots"
topic_id: addon.entityjs.map-armor-bones-to-equipment-slots
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.map-armor-bones-to-equipment-slots.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_map-armor-bones-to-equipment-slots.js`. Restart Minecraft.

## Syntax

`event.create(id, type).addArmorItemLayer(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:guard'` | Registry name for the new entry. |
| `type` | `'entityjs:living'` | Selects the builder type. |
| `callback` | `global.guardArmor` | Configures how equipped armor is drawn on the model. |

`armor.withArmorBoneMapping(map)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `map` | `{visor: 'head'}` | Maps equipment slots to the corresponding armor bones. |

`addArmorItemLayer(callback)` supplies an armor builder. Replace the bone names with names from your model. `withArmorBoneMapping(map)` sets the initial mapping. The empty render callbacks do no drawing.

## Example

```javascript
// Track whether the render callbacks were accepted.
global.guardChain = {}
// Map model bones to the equipment slots of a living entity.
global.guardArmor = armor => {
			armor.withArmorItemLayer(() => true)
			armor.withArmorBoneMapping({visor: 'head'})
			armor.setHeadArmorBone(() => 'head')
			armor.setChestArmorBone(() => 'chest')
			armor.setFeetArmorBone(() => 'feet')
			armor.setLegArmorBone(() => 'leg')
			armor.setMainHandArmorBone(() => 'mainhand')
			armor.setOffhandArmorBone(() => 'offhand')
			armor.setLeftFootArmorBone(() => 'leftfoot')
			armor.setRightFootArmorBone(() => 'rightfoot')
			armor.setLeftLegArmorBone(() => 'leftleg')
			armor.setRightLegArmorBone(() => 'rightleg')
			armor.setLeftShoulderArmorBone(() => 'leftshoulder')
			armor.setRightShoulderArmorBone(() => 'rightshoulder')
			global.guardChain.ok = armor.renderArmor(context => {}).renderBone(context => {}) == armor
}

// Register an entity with the armor callback.
StartupEvents.registry('entity_type', event => {
	// Supply the entity ID and the living entity builder type.
	event.create('kubejs:guard', 'entityjs:living').addArmorItemLayer(global.guardArmor)
})
```

## What it does

Invoking the registered callback with an armor builder produced 13 bone mappings. Both shoulders mapped to the chest, and the visor mapped to the head. This check inspected the map without rendering armor.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
