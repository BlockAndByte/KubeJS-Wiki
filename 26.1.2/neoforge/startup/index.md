---
title: Startup scripts
topic_id: core.startup.index
kind: directory
folders:
  - startup_scripts
section: Startup scripts
directory: true
---

Put these scripts in `kubejs/startup_scripts/` inside your Minecraft instance.

Use startup scripts to register or modify content such as items and blocks. Restart the game after editing these scripts.

## Articles

### Armor materials

- [Choose a boots material](items/armor-materials/tool-boots.md)
- [Choose a chestplate material](items/armor-materials/tool-chestplate.md)
- [Choose a helmet material](items/armor-materials/tool-helmet.md)
- [Choose a leggings material](items/armor-materials/tool-leggings.md)
- [Choose an animal armor material](items/armor-materials/tool-animal.md)

### Attributes

- [Attach an attribute by category](players/attributes/attribute-category.md)
- [Attach an attribute to monsters](players/attributes/attribute-monster.md)
- [Create a boolean attribute](players/attributes/attribute-boolean.md)
- [Enable attribute synchronization](players/attributes/attribute-sync.md)
- [Register a player attribute](players/attributes/register-a-player-attribute.md)
- [Select entity types for an attribute](players/attributes/attribute-filter.md)
- [Set an attribute range](players/attributes/attribute-range.md)
- [Set negative attribute sentiment](players/attributes/attribute-negative.md)
- [Set neutral attribute sentiment](players/attributes/attribute-neutral.md)
- [Set positive attribute sentiment](players/attributes/attribute-positive.md)
- [Understand attributes](players/attributes/attribute-reference.md)

### Block entities

- [Register a ticking block entity](blocks/block-entities/register-block-entity.md)

### Block entity callbacks

- [Check a block entity ticker](blocks/block-entity-callbacks/block-hook-storage-data-ticker.md)
- [Check a block without ticking](blocks/block-entity-callbacks/block-hook-storage-data-unticked.md)
- [Check an unregistered block event](blocks/block-entity-callbacks/block-hook-storage-data-unknown.md)
- [Check for a missing block placer](blocks/block-entity-callbacks/block-hook-storage-data-placer.md)
- [Create a block entity update packet](blocks/block-entity-callbacks/block-hook-storage-data-packet.md)
- [Deliver a block event locally](blocks/block-entity-callbacks/block-hook-storage-data-handler.md)
- [Read a block name on the server](blocks/block-entity-callbacks/block-hook-storage-data-named.md)
- [Read block entity update data](blocks/block-entity-callbacks/block-hook-storage-data-tag.md)

### Block entity storage

- [Add a block entity fluid tank](blocks/block-entity-storage/add-a-block-entity-fluid-tank.md)
- [Add a block entity inventory](blocks/block-entity-storage/add-a-block-entity-inventory.md)
- [Add block entity energy storage](blocks/block-entity-storage/add-a-block-entity-energy-storage.md)
- [Add energy](blocks/block-entity-storage/block-hook-energy-add.md)
- [Check a fluid filter](blocks/block-entity-storage/block-hook-tank-valid.md)
- [Check an inventory attachment filter](blocks/block-entity-storage/block-hook-storage-filter.md)
- [Check for block entity attachments](blocks/block-entity-storage/block-hook-storage-tx-attached.md)
- [Check for insufficient energy](blocks/block-entity-storage/block-hook-energy-insufficient.md)
- [Check whether storage is mutable](blocks/block-entity-storage/block-hook-storage-mutable.md)
- [Commit a water extraction](blocks/block-entity-storage/block-hook-tank-tx-extract.md)
- [Commit a water insertion](blocks/block-entity-storage/block-hook-tank-tx-insert.md)
- [Commit an energy extraction](blocks/block-entity-storage/block-hook-energy-tx-extract.md)
- [Commit an energy insertion](blocks/block-entity-storage/block-hook-energy-tx-insert.md)
- [Consume stored energy](blocks/block-entity-storage/block-hook-energy-spend.md)
- [Count fluid compartments](blocks/block-entity-storage/block-hook-tank-size.md)
- [Extract from attached storage](blocks/block-entity-storage/block-hook-storage-extract.md)
- [Fill a nearly full battery](blocks/block-entity-storage/block-hook-energy-limit.md)
- [Insert into attached storage](blocks/block-entity-storage/block-hook-storage-insert.md)
- [Preview energy consumption](blocks/block-entity-storage/block-hook-energy-check.md)
- [Read a block battery](blocks/block-entity-storage/block-hook-energy-read.md)
- [Read a fluid tank](blocks/block-entity-storage/block-hook-tank-read.md)
- [Read an attached slot limit](blocks/block-entity-storage/block-hook-storage-limit.md)
- [Read energy as a long](blocks/block-entity-storage/block-hook-energy-amount.md)
- [Read energy capacity](blocks/block-entity-storage/block-hook-energy-capacity.md)
- [Read fluid capacity](blocks/block-entity-storage/block-hook-tank-capacity.md)
- [Read storage dimensions](blocks/block-entity-storage/block-hook-storage-shape.md)
- [Read the fluid amount](blocks/block-entity-storage/block-hook-tank-amount.md)
- [Read the inventory stack list](blocks/block-entity-storage/block-hook-storage-tx-stacks.md)
- [Read the stored fluid resource](blocks/block-entity-storage/block-hook-tank-resource.md)
- [Remove energy](blocks/block-entity-storage/block-hook-energy-remove.md)
- [Roll back a water extraction](blocks/block-entity-storage/block-hook-tank-tx-extract-rollback.md)
- [Roll back a water insertion](blocks/block-entity-storage/block-hook-tank-tx-insert-rollback.md)
- [Roll back an energy extraction](blocks/block-entity-storage/block-hook-energy-tx-extract-rollback.md)
- [Roll back an energy insertion](blocks/block-entity-storage/block-hook-energy-tx-insert-rollback.md)
- [Simulate an attached extraction](blocks/block-entity-storage/block-hook-storage-preview.md)
- [Simulate an energy deposit](blocks/block-entity-storage/block-hook-energy-simulate.md)
- [Simulate energy removal](blocks/block-entity-storage/block-hook-energy-preview.md)
- [Write and read an attached slot](blocks/block-entity-storage/block-hook-storage-stack.md)

### Block events

- [Detect power switching off](../server/blocks/block-events/detector-off.md)
- [Detect power switching on](../server/blocks/block-events/detector-on.md)
- [Log a random block tick](../server/blocks/block-events/random-block-tick.md)
- [Track detector power changes](../server/blocks/block-events/detector-change.md)

### Block interactions

- [Allow replacement from above](blocks/block-interactions/block-hook-replace.md)
- [Bounce after landing](blocks/block-interactions/block-hook-bounce.md)
- [Change a property when mirrored](blocks/block-interactions/block-hook-mirror.md)
- [Check a block property before setting it](blocks/block-interactions/block-hook-property.md)
- [Check for a placing player](blocks/block-interactions/block-hook-player.md)
- [Check for water during placement](blocks/block-interactions/block-hook-fluid.md)
- [Check secondary use during placement](blocks/block-interactions/block-hook-secondary.md)
- [Check the fall height](blocks/block-interactions/block-hook-fall.md)
- [Choose a default block state](blocks/block-interactions/block-hook-default.md)
- [Count block state properties](blocks/block-interactions/block-hook-properties.md)
- [Cycle a property on rotation](blocks/block-interactions/block-hook-rotate.md)
- [Detect an entity inside a block](blocks/block-interactions/block-hook-inside.md)
- [Detect stepping on a block](blocks/block-interactions/block-hook-stepped.md)
- [Handle a custom block right-click](blocks/block-interactions/block-hook-use.md)
- [Read the clicked face](blocks/block-interactions/block-hook-face.md)
- [Read the placement direction](blocks/block-interactions/block-hook-direction.md)
- [Read the placement hand and item](blocks/block-interactions/block-hook-context.md)
- [Read the placement position](blocks/block-interactions/block-hook-position.md)
- [Run a random tick callback](blocks/block-interactions/block-hook-random.md)
- [Set a property on placement](blocks/block-interactions/block-hook-placement.md)
- [Set block bounciness](blocks/block-interactions/block-hook-bouncy.md)
- [Set vertical velocity after landing](blocks/block-interactions/block-hook-velocity.md)

### Block modifications

- [Change a block jump factor](blocks/block-modifications/block-modify-jump.md)
- [Change a block light level](blocks/block-modifications/block-modify-light.md)
- [Change a block speed factor](blocks/block-modifications/block-modify-speed.md)
- [Change a block translation key](blocks/block-modifications/block-modify-name.md)
- [Change blast resistance](blocks/block-modifications/block-modify-resistance.md)
- [Change block hardness](blocks/block-modifications/block-modify-hardness.md)
- [Change block properties](blocks/block-modifications/change-block-properties.md)
- [Change block sounds](blocks/block-modifications/block-modify-sound.md)
- [Change friction](blocks/block-modifications/block-modify-friction.md)
- [Change the correct tool requirement](blocks/block-modifications/block-modify-tool.md)

### Block registration

- [Allow sight through a block](blocks/block-registration/block-view.md)
- [Assign both block and item tags](blocks/block-registration/block-tagboth.md)
- [Check a block without waterlogging](blocks/block-registration/block-traits-dry.md)
- [Check a full opaque block](blocks/block-registration/block-traits-solid.md)
- [Check collision with fullBlock disabled](blocks/block-registration/block-traits-full.md)
- [Check cutout block behavior](blocks/block-registration/block-traits-cutout.md)
- [Check cutout occlusion](blocks/block-registration/block-traits-occlusion.md)
- [Check for an empty collision shape](blocks/block-registration/block-traits-empty.md)
- [Check for waterlogging support](blocks/block-registration/block-traits-water.md)
- [Check occlusion with opaque disabled](blocks/block-registration/block-traits-opaque.md)
- [Check the wooden door type](blocks/block-registration/block-traits-wood.md)
- [Check translucent block behavior](blocks/block-registration/block-traits-translucent.md)
- [Choose a fence gate wood type](blocks/block-registration/block-gate.md)
- [Choose a map color from block state](blocks/block-registration/block-dynamic-map.md)
- [Choose a note block instrument](blocks/block-registration/block-instrument.md)
- [Combine two separate outline boxes](blocks/block-registration/block-traits-join.md)
- [Configure a block item](blocks/block-registration/block-item.md)
- [Copy ice friction](blocks/block-registration/block-copy.md)
- [Define a half-height shape](blocks/block-registration/block-box.md)
- [Define a normalized shape](blocks/block-registration/block-box-units.md)
- [Disable block drops](blocks/block-registration/block-drop.md)
- [Disable block occlusion](blocks/block-registration/block-solid.md)
- [Disable block suffocation](blocks/block-registration/block-suffocation.md)
- [Disable redstone conduction](blocks/block-registration/block-conduction.md)
- [Enable waterlogging](blocks/block-registration/block-water.md)
- [Give a block a half-height collision box](blocks/block-registration/block-traits-thin.md)
- [Measure a half-height outline](blocks/block-registration/block-traits-box.md)
- [Prevent valid spawn surfaces](blocks/block-registration/block-spawns.md)
- [Read the collision height of a low block](blocks/block-registration/block-traits-collision.md)
- [Read the default solid block behavior](blocks/block-registration/block-traits-plain.md)
- [Register a light-emitting block](blocks/block-registration/register-a-light-emitting-block.md)
- [Register an unbreakable block](blocks/block-registration/block-unbreakable.md)
- [Remove a block collision shape](blocks/block-registration/block-collision.md)
- [Require a correct tool for drops](blocks/block-registration/block-tool.md)
- [Set a jump factor](blocks/block-registration/block-jump.md)
- [Set a map color](blocks/block-registration/block-map.md)
- [Set a movement speed factor](blocks/block-registration/block-speed.md)
- [Set blast resistance](blocks/block-registration/block-resistance.md)
- [Set block friction](blocks/block-registration/block-friction.md)
- [Set block hardness](blocks/block-registration/block-hardness.md)
- [Set falling block dust color](blocks/block-registration/block-falling-color.md)
- [Tag a block and its item](blocks/block-registration/block-tag.md)
- [Tag only the block item](blocks/block-registration/block-tagitem.md)
- [Tag only the block](blocks/block-registration/block-tagblock.md)
- [Turn off the correct tool requirement](blocks/block-registration/block-tool-option.md)

### Block sounds

- [Set a sound type by name](blocks/block-sounds/block-sound.md)
- [Use crop block sounds](blocks/block-sounds/block-crop-sound.md)
- [Use glass block sounds](blocks/block-sounds/block-glass-sound.md)
- [Use grass block sounds](blocks/block-sounds/block-grass-sound.md)
- [Use gravel block sounds](blocks/block-sounds/block-gravel-sound.md)
- [Use no block sounds](blocks/block-sounds/block-no-sound.md)
- [Use sand block sounds](blocks/block-sounds/block-sand-sound.md)
- [Use stone block sounds](blocks/block-sounds/block-stone-sound.md)
- [Use wood block sounds](blocks/block-sounds/block-wood-sound.md)

### Block types

- [Register a button](blocks/block-types/block-type-button.md)
- [Register a cardinal block](blocks/block-types/block-type-cardinal.md)
- [Register a crop](blocks/block-types/block-type-crop.md)
- [Register a door](blocks/block-types/block-type-door.md)
- [Register a falling block](blocks/block-types/block-type-falling.md)
- [Register a fence gate](blocks/block-types/block-type-fence-gate.md)
- [Register a fence](blocks/block-types/block-type-fence.md)
- [Register a pillar](blocks/block-types/block-type-pillar.md)
- [Register a pressure plate](blocks/block-types/block-type-pressure-plate.md)
- [Register a slab](blocks/block-types/block-type-slab.md)
- [Register a trapdoor](blocks/block-types/block-type-trapdoor.md)
- [Register a wall](blocks/block-types/block-type-wall.md)
- [Register carpet](blocks/block-types/block-type-carpet.md)
- [Register stairs](blocks/block-types/block-type-stairs.md)
- [Set a button press duration](blocks/block-types/block-button-time.md)
- [Set a pressure plate interval](blocks/block-types/block-plate-time.md)
- [Use oak behavior for a button](blocks/block-types/block-wood-button.md)
- [Use oak behavior for a pressure plate](blocks/block-types/block-wood-pressure-plate.md)

### Controls and client events

- [Register a key binding](interface/controls-and-client-events/register-key.md)

### Creative tabs

- [Change a creative tab](items/creative-tabs/creative-tab-contents.md)

### Crops

- [Allow farmers to plant seeds](blocks/crops/block-crop-plant.md)
- [Choose a crop age limit](blocks/crops/block-crop-age.md)
- [Choose a crop harvest](blocks/crops/block-crop-drop.md)
- [Keep a crop at its current age](blocks/crops/block-crop-static.md)
- [Omit seeds from mature crop drops](blocks/crops/block-crop-no-seeds.md)
- [Set a crop outline](blocks/crops/block-crop-shape.md)
- [Set a crop survival rule](blocks/crops/block-crop-soil.md)
- [Set crop growth from bone meal and random ticks](blocks/crops/block-crop-growth.md)
- [Set the harvest count](blocks/crops/block-crop-count.md)
- [Skip the crop seed item](blocks/crops/block-crop-item.md)
- [Use beetroot crop outlines](blocks/crops/block-crop-beetroot.md)
- [Use carrot crop outlines](blocks/crops/block-crop-carrot.md)
- [Use potato crop outlines](blocks/crops/block-crop-potato.md)
- [Use wheat crop outlines](blocks/crops/block-crop-wheat.md)

### Effects and potions

- [Add an effect attribute modifier](players/effects-and-potions/mob-effect-modifier.md)
- [Add an explicit effect instance](players/effects-and-potions/potion-explicit.md)
- [Add Speed to a potion](players/effects-and-potions/potion-basic.md)
- [Choose a neutral effect category](players/effects-and-potions/mob-effect-category.md)
- [Combine two potion effects](players/effects-and-potions/potion-multiple.md)
- [Register a beneficial effect](players/effects-and-potions/mob-effect-beneficial.md)
- [Register a harmful effect](players/effects-and-potions/mob-effect-harmful.md)
- [Register a mob effect](players/effects-and-potions/register-a-mob-effect.md)
- [Register a potion](players/effects-and-potions/register-a-potion.md)
- [Register an instant effect](players/effects-and-potions/mob-effect-instant.md)
- [Run an effect tick callback](players/effects-and-potions/mob-effect-tick.md)
- [Set a potion amplifier](players/effects-and-potions/potion-level.md)
- [Set a potion duration](players/effects-and-potions/potion-time.md)
- [Set an effect color](players/effects-and-potions/mob-effect-color.md)
- [Set potion visibility](players/effects-and-potions/potion-particles.md)
- [Set the potion icon flag](players/effects-and-potions/potion-icon.md)
- [Supply a hidden potion effect](players/effects-and-potions/potion-hidden.md)
- [Turn off instant application](players/effects-and-potions/mob-effect-toggle.md)

### Fluid registration

- [Add a fluid tag](fluids/fluid-registration/fluid-tag.md)
- [Allow source conversion](fluids/fluid-registration/fluid-source.md)
- [Choose a fluid translation key](fluids/fluid-registration/fluid-description.md)
- [Disable drowning](fluids/fluid-registration/fluid-drown.md)
- [Disable entity pushing](fluids/fluid-registration/fluid-push.md)
- [Disable swimming](fluids/fluid-registration/fluid-swim.md)
- [Enable boat support](fluids/fluid-registration/fluid-boat.md)
- [Enable extinguishing](fluids/fluid-registration/fluid-extinguish.md)
- [Enable hydration](fluids/fluid-registration/fluid-hydrate.md)
- [Make a fluid emit light](fluids/fluid-registration/fluid-light.md)
- [Scale fluid motion](fluids/fluid-registration/fluid-motion.md)
- [Set a fall distance modifier](fluids/fluid-registration/fluid-fall.md)
- [Set a fluid path type](fluids/fluid-registration/fluid-path.md)
- [Set a fluid’s screen and block overlays](fluids/fluid-registration/fluid-overlays.md)
- [Set an adjacent path type](fluids/fluid-registration/fluid-adjacent.md)
- [Set fluid blast resistance](fluids/fluid-registration/fluid-resistance.md)
- [Set fluid density](fluids/fluid-registration/fluid-density.md)
- [Set fluid rarity](fluids/fluid-registration/fluid-rarity.md)
- [Set fluid temperature](fluids/fluid-registration/fluid-temperature.md)
- [Set fluid tick interval](fluids/fluid-registration/fluid-tick.md)
- [Set fluid viscosity](fluids/fluid-registration/fluid-viscosity.md)
- [Set slope search distance](fluids/fluid-registration/fluid-slope.md)
- [Set textures and tint on a fluid type](fluids/fluid-registration/fluid-type-textures.md)
- [Set the level decrease](fluids/fluid-registration/fluid-decrease.md)
- [Skip bucket registration](fluids/fluid-registration/fluid-bucket.md)
- [Skip fluid block registration](fluids/fluid-registration/fluid-block.md)
- [Tint a custom fluid](fluids/fluid-registration/tint-a-flowing-fluid.md)

### Food builders

- [Add a food effect](items/food-builders/item-effect.md)
- [Build food properties](items/food-builders/item-meal.md)
- [Make a fast snack](items/food-builders/item-quick.md)
- [Remove a food effect](items/food-builders/item-remove-effect.md)
- [Require hunger to eat](items/food-builders/item-edible.md)
- [Set eating time](items/food-builders/item-eat-time.md)
- [Set food values](items/food-builders/item-food.md)

### Fuel and composting

- [Set an item burn time](items/fuel-and-composting/item-fuel.md)

### Item modifications

- [Add a custom item name](items/item-modifications/item-modify-name.md)
- [Add damage resistance](items/item-modifications/item-modify-add-resist.md)
- [Add default glint](items/item-modifications/item-modify-glint.md)
- [Add default lore](items/item-modifications/item-modify-lore.md)
- [Change an item stack size](items/item-modifications/change-item-stack-size.md)
- [Change an item translation key](items/item-modifications/item-modify-key.md)
- [Change default firework duration](items/item-modifications/item-modify-rocket.md)
- [Change default rarity](items/item-modifications/item-modify-rarity.md)
- [Change nutrition and saturation](items/item-modifications/item-modify-food.md)
- [Change the crafting remainder](items/item-modifications/item-modify-remainder.md)
- [Change the durability limit](items/item-modifications/item-modify-durability.md)
- [Change the stack limit](items/item-modifications/item-modify-stack.md)
- [Clear damage resistance](items/item-modifications/item-modify-clear-resistance.md)
- [Disable repair by combining](items/item-modifications/item-modify-repair.md)
- [Hide additional item details](items/item-modifications/item-modify-hidden.md)
- [Hide the default tooltip](items/item-modifications/item-modify-hide.md)
- [Include dye in the tooltip](items/item-modifications/item-modify-dyed-tooltip.md)
- [Make a tool unbreakable](items/item-modifications/item-modify-unbreakable.md)
- [Read an existing default component](items/item-modifications/item-modify-read.md)
- [Remove a default component](items/item-modifications/item-modify-remove.md)
- [Replace the default item name](items/item-modifications/item-modify-item-name.md)
- [Set a component directly](items/item-modifications/item-modify-components.md)
- [Set a default base color](items/item-modifications/item-modify-base.md)
- [Set a default container lock](items/item-modifications/item-modify-lock.md)
- [Set a default container loot table](items/item-modifications/item-modify-loot.md)
- [Set a default leather dye](items/item-modifications/item-modify-dyed.md)
- [Set a default loot table seed](items/item-modifications/item-modify-seed.md)
- [Set a default map color](items/item-modifications/item-modify-map-color.md)
- [Set a default repair cost](items/item-modifications/item-modify-repair-cost.md)
- [Set a goat horn instrument](items/item-modifications/item-modify-instrument.md)
- [Set a note block sound](items/item-modifications/item-modify-note.md)
- [Set block entity data](items/item-modifications/item-modify-block-data.md)
- [Set both lore lists](items/item-modifications/item-modify-styled-lore.md)
- [Set bucket entity data](items/item-modifications/item-modify-bucket.md)
- [Set damage resistance](items/item-modifications/item-modify-resist.md)
- [Set default block properties](items/item-modifications/item-modify-state.md)
- [Set default custom data](items/item-modifications/item-modify-data.md)
- [Set default model data](items/item-modifications/item-modify-model.md)
- [Set default potion contents](items/item-modifications/item-modify-potion-contents.md)
- [Set default tool properties](items/item-modifications/item-modify-tool.md)
- [Set food properties from an object](items/item-modifications/item-modify-food-object.md)
- [Set initial damage](items/item-modifications/item-modify-damage.md)
- [Set spawn egg data](items/item-modifications/item-modify-entity.md)
- [Set the default potion ID](items/item-modifications/item-modify-potion-id.md)
- [Show the unbreakable property](items/item-modifications/item-modify-unbreakable-tooltip.md)

### Item registration

- [Add an item tooltip](items/item-registration/item-tooltip.md)
- [Add an item](items/item-registration/add-item.md)
- [Add cactus damage immunity](items/item-registration/item-immune.md)
- [Allow walking on powder snow](items/item-registration/item-snow.md)
- [Calculate dropped item lifespan](items/item-registration/item-dynamic-life.md)
- [Check an item ability](items/item-registration/item-action.md)
- [Check gaze protection](items/item-registration/item-gaze-check.md)
- [Check the stack for piglin neutrality](items/item-registration/item-piglin-check.md)
- [Check the stack for powder snow](items/item-registration/item-snow-check.md)
- [Choose a crafting remainder](items/item-registration/item-remainder.md)
- [Choose a durability bar color](items/item-registration/item-color.md)
- [Choose a jukebox song](items/item-registration/item-jukebox.md)
- [Choose item rarity](items/item-registration/item-rarity.md)
- [Compute a name from a stack](items/item-registration/item-custom-name.md)
- [Disable combining items for repair](items/item-registration/item-repair.md)
- [Give an item a glint](items/item-registration/item-glow.md)
- [Give an item durability](items/item-registration/item-durability.md)
- [Limit damage to cactus damage](items/item-registration/item-only.md)
- [Make an item unstackable](items/item-registration/item-single.md)
- [Register a fire-resistant item](items/item-registration/item-fire.md)
- [Reject cactus damage](items/item-registration/item-damage.md)
- [Remove fire resistance](items/item-registration/item-fire-option.md)
- [Return a bucket after crafting](items/item-registration/item-crafting.md)
- [Set a stack limit](items/item-registration/item-stack.md)
- [Set an item component](items/item-registration/item-component.md)
- [Set dropped item lifespan](items/item-registration/item-lifespan.md)
- [Set durability bar width](items/item-registration/item-width.md)
- [Set gaze protection](items/item-registration/item-gaze.md)
- [Set piglin neutrality](items/item-registration/item-piglin.md)
- [Set shears durability](items/item-registration/tool-shears.md)
- [Set the use animation](items/item-registration/item-animation.md)
- [Set the use duration](items/item-registration/item-duration.md)

### Models and textures

- [Check the block entity renderer event](interface/models-and-textures/block-renderer-event.md)
- [Check the entity renderer registry event](interface/models-and-textures/entity-renderer-event.md)
- [Register conditional model properties](interface/models-and-textures/model-properties.md)
- [Tint an item texture](interface/models-and-textures/tint-an-item-texture.md)

### Screens and tooltips

- [Check the menu screen registry event](interface/screens-and-tooltips/menu-screen-event.md)

### Script lifecycle

- [Run a startup lifecycle script](utilities/script-lifecycle/run-a-startup-lifecycle-script.md)

### Scripting basics

- [Global object](../scripting/global.md)

### Smithing templates

- [Choose a smithing slot icon](recipes/smithing-templates/compare-icons.md)
- [Describe smithing ingredients](recipes/smithing-templates/template-ingredients.md)
- [Describe what a smithing template applies to](recipes/smithing-templates/template-applies-to.md)
- [Set armor icons for a smithing template](recipes/smithing-templates/template-armor-icons.md)
- [Set axe icon for a smithing template](recipes/smithing-templates/template-axe-icon.md)
- [Set boots icon for a smithing template](recipes/smithing-templates/template-boots-icon.md)
- [Set chestplate icon for a smithing template](recipes/smithing-templates/template-chestplate-icon.md)
- [Set crystal icons for a smithing template](recipes/smithing-templates/template-crystal-icons.md)
- [Set custom addition icon for a smithing template](recipes/smithing-templates/template-add-ingredients-slot-icon.md)
- [Set custom base icon for a smithing template](recipes/smithing-templates/template-add-applies-to-slot-icon.md)
- [Set diamond icon for a smithing template](recipes/smithing-templates/template-diamond-icon.md)
- [Set dust icon for a smithing template](recipes/smithing-templates/template-dust-icon.md)
- [Set emerald icon for a smithing template](recipes/smithing-templates/template-emerald-icon.md)
- [Set equipment icons for a smithing template](recipes/smithing-templates/template-equipment-icons.md)
- [Set helmet icon for a smithing template](recipes/smithing-templates/template-helmet-icon.md)
- [Set hoe icon for a smithing template](recipes/smithing-templates/template-hoe-icon.md)
- [Set ingot and crystal icons for a smithing template](recipes/smithing-templates/template-ingot-and-crystal-icons.md)
- [Set ingot icon for a smithing template](recipes/smithing-templates/template-ingot-icon.md)
- [Set lapis icon for a smithing template](recipes/smithing-templates/template-lapis-icon.md)
- [Set leggings icon for a smithing template](recipes/smithing-templates/template-leggings-icon.md)
- [Set pickaxe icon for a smithing template](recipes/smithing-templates/template-pickaxe-icon.md)
- [Set quartz icon for a smithing template](recipes/smithing-templates/template-quartz-icon.md)
- [Set shard icon for a smithing template](recipes/smithing-templates/template-shard-icon.md)
- [Set shovel icon for a smithing template](recipes/smithing-templates/template-shovel-icon.md)
- [Set smithing template icons and hints](recipes/smithing-templates/smithing-slot-icons.md)
- [Set sword icon for a smithing template](recipes/smithing-templates/template-sword-icon.md)
- [Set the smithing addition slot description](recipes/smithing-templates/template-ingredients-slot-description.md)
- [Set the smithing base slot description](recipes/smithing-templates/template-applies-to-slot-description.md)
- [Set tool icons for a smithing template](recipes/smithing-templates/template-tool-icons.md)

### Sound and particles

- [Register a sound event](interface/sound-and-particles/register-a-sound-event.md)

### Tool materials

- [Register a tool tier](items/tool-materials/register-a-tool-tier.md)
- [Set a tool repair tag](items/tool-materials/tool-repair.md)
- [Set the incorrect drops tag](items/tool-materials/tool-drops.md)
- [Set tool enchantability](items/tool-materials/tool-enchantability.md)
- [Set tool mining speed](items/tool-materials/tool-mining.md)
- [Set tool tier durability](items/tool-materials/tool-durability.md)

### Translations

- [Change a mod name in tooltips](interface/translations/custom-mod-name.md)

### Villagers and job sites

- [Choose a villager work sound](entities/villagers-and-job-sites/villager-profession-sound.md)
- [Choose point of interest states](entities/villagers-and-job-sites/point-of-interest-type-states.md)
- [Configure a point of interest](entities/villagers-and-job-sites/point-of-interest-type-limits.md)
- [Select a job site by ID](entities/villagers-and-job-sites/villager-profession-id.md)
- [Select job sites by tag](entities/villagers-and-job-sites/villager-profession-tag.md)
- [Set a secondary villager job site](entities/villagers-and-job-sites/villager-profession-secondary.md)
- [Set villager requested items](entities/villagers-and-job-sites/villager-profession-request.md)
