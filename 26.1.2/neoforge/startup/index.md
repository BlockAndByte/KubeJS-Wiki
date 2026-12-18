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

Registers or modifies content during startup. The verified examples create an item and a ticking block entity.

## Articles

### Armor materials

- [Choose a boots material](tool-boots.md)
- [Choose a chestplate material](tool-chestplate.md)
- [Choose a helmet material](tool-helmet.md)
- [Choose a leggings material](tool-leggings.md)
- [Choose an animal armor material](tool-animal.md)

### Attributes

- [Attach an attribute by category](attribute-category.md)
- [Attach an attribute to monsters](attribute-monster.md)
- [Create a boolean attribute](attribute-boolean.md)
- [Enable attribute synchronization](attribute-sync.md)
- [Register a player attribute](register-a-player-attribute.md)
- [Select entity types for an attribute](attribute-filter.md)
- [Set an attribute range](attribute-range.md)
- [Set negative attribute sentiment](attribute-negative.md)
- [Set neutral attribute sentiment](attribute-neutral.md)
- [Set positive attribute sentiment](attribute-positive.md)
- [Understand vanilla attributes](attribute-reference.md)

### Block entities

- [Register a ticking block entity](register-block-entity.md)

### Block entity callbacks

- [Check a block entity ticker](block-hook-storage-data-ticker.md)
- [Check a block without ticking](block-hook-storage-data-unticked.md)
- [Check an unregistered block event](block-hook-storage-data-unknown.md)
- [Check for a missing block placer](block-hook-storage-data-placer.md)
- [Create a block entity update packet](block-hook-storage-data-packet.md)
- [Deliver a block event locally](block-hook-storage-data-handler.md)
- [Read a block name on the server](block-hook-storage-data-named.md)
- [Read block entity update data](block-hook-storage-data-tag.md)

### Block entity storage

- [Add a block entity fluid tank](add-a-block-entity-fluid-tank.md)
- [Add a block entity inventory](add-a-block-entity-inventory.md)
- [Add block entity energy storage](add-a-block-entity-energy-storage.md)
- [Add energy](block-hook-energy-add.md)
- [Check a fluid filter](block-hook-tank-valid.md)
- [Check an inventory attachment filter](block-hook-storage-filter.md)
- [Check for block entity attachments](block-hook-storage-tx-attached.md)
- [Check for insufficient energy](block-hook-energy-insufficient.md)
- [Check whether storage is mutable](block-hook-storage-mutable.md)
- [Commit a water extraction](block-hook-tank-tx-extract.md)
- [Commit a water insertion](block-hook-tank-tx-insert.md)
- [Commit an energy extraction](block-hook-energy-tx-extract.md)
- [Commit an energy insertion](block-hook-energy-tx-insert.md)
- [Consume stored energy](block-hook-energy-spend.md)
- [Count fluid compartments](block-hook-tank-size.md)
- [Extract from attached storage](block-hook-storage-extract.md)
- [Fill a nearly full battery](block-hook-energy-limit.md)
- [Insert into attached storage](block-hook-storage-insert.md)
- [Preview energy consumption](block-hook-energy-check.md)
- [Read a block battery](block-hook-energy-read.md)
- [Read a fluid tank](block-hook-tank-read.md)
- [Read an attached slot limit](block-hook-storage-limit.md)
- [Read energy as a long](block-hook-energy-amount.md)
- [Read energy capacity](block-hook-energy-capacity.md)
- [Read fluid capacity](block-hook-tank-capacity.md)
- [Read storage dimensions](block-hook-storage-shape.md)
- [Read the fluid amount](block-hook-tank-amount.md)
- [Read the inventory stack list](block-hook-storage-tx-stacks.md)
- [Read the stored fluid resource](block-hook-tank-resource.md)
- [Remove energy](block-hook-energy-remove.md)
- [Roll back a water extraction](block-hook-tank-tx-extract-rollback.md)
- [Roll back a water insertion](block-hook-tank-tx-insert-rollback.md)
- [Roll back an energy extraction](block-hook-energy-tx-extract-rollback.md)
- [Roll back an energy insertion](block-hook-energy-tx-insert-rollback.md)
- [Simulate an attached extraction](block-hook-storage-preview.md)
- [Simulate an energy deposit](block-hook-energy-simulate.md)
- [Simulate energy removal](block-hook-energy-preview.md)
- [Write and read an attached slot](block-hook-storage-stack.md)

### Block events

- [Detect power switching off](../server/detector-off.md)
- [Detect power switching on](../server/detector-on.md)
- [Log a random block tick](../server/random-block-tick.md)
- [Track detector power changes](../server/detector-change.md)

### Block interactions

- [Allow replacement from above](block-hook-replace.md)
- [Bounce after landing](block-hook-bounce.md)
- [Change a property when mirrored](block-hook-mirror.md)
- [Check a block property before setting it](block-hook-property.md)
- [Check for a placing player](block-hook-player.md)
- [Check for water during placement](block-hook-fluid.md)
- [Check secondary use during placement](block-hook-secondary.md)
- [Check the fall height](block-hook-fall.md)
- [Choose a default block state](block-hook-default.md)
- [Count block state properties](block-hook-properties.md)
- [Cycle a property on rotation](block-hook-rotate.md)
- [Detect an entity inside a block](block-hook-inside.md)
- [Detect stepping on a block](block-hook-stepped.md)
- [Handle a custom block right-click](block-hook-use.md)
- [Read the clicked face](block-hook-face.md)
- [Read the placement direction](block-hook-direction.md)
- [Read the placement hand and item](block-hook-context.md)
- [Read the placement position](block-hook-position.md)
- [Run a random tick callback](block-hook-random.md)
- [Set a property on placement](block-hook-placement.md)
- [Set block bounciness](block-hook-bouncy.md)
- [Set vertical velocity after landing](block-hook-velocity.md)

### Block modifications

- [Change a block jump factor](block-modify-jump.md)
- [Change a block light level](block-modify-light.md)
- [Change a block speed factor](block-modify-speed.md)
- [Change a block translation key](block-modify-name.md)
- [Change blast resistance](block-modify-resistance.md)
- [Change block hardness](block-modify-hardness.md)
- [Change block properties](change-block-properties.md)
- [Change block sounds](block-modify-sound.md)
- [Change friction](block-modify-friction.md)
- [Change the correct tool requirement](block-modify-tool.md)

### Block registration

- [Allow sight through a block](block-view.md)
- [Assign both block and item tags](block-tagboth.md)
- [Check a block without waterlogging](block-traits-dry.md)
- [Check a full opaque block](block-traits-solid.md)
- [Check collision with fullBlock disabled](block-traits-full.md)
- [Check cutout block behavior](block-traits-cutout.md)
- [Check cutout occlusion](block-traits-occlusion.md)
- [Check for an empty collision shape](block-traits-empty.md)
- [Check for waterlogging support](block-traits-water.md)
- [Check occlusion with opaque disabled](block-traits-opaque.md)
- [Check the wooden door type](block-traits-wood.md)
- [Check translucent block behavior](block-traits-translucent.md)
- [Choose a fence gate wood type](block-gate.md)
- [Choose a map color from block state](block-dynamic-map.md)
- [Choose a note block instrument](block-instrument.md)
- [Combine two separate outline boxes](block-traits-join.md)
- [Configure a block item](block-item.md)
- [Copy ice friction](block-copy.md)
- [Define a half-height shape](block-box.md)
- [Define a normalized shape](block-box-units.md)
- [Disable block drops](block-drop.md)
- [Disable block occlusion](block-solid.md)
- [Disable block suffocation](block-suffocation.md)
- [Disable redstone conduction](block-conduction.md)
- [Enable waterlogging](block-water.md)
- [Give a block a half-height collision box](block-traits-thin.md)
- [Measure a half-height outline](block-traits-box.md)
- [Prevent valid spawn surfaces](block-spawns.md)
- [Read the collision height of a low block](block-traits-collision.md)
- [Read the default solid block behavior](block-traits-plain.md)
- [Register a light-emitting block](register-a-light-emitting-block.md)
- [Register an unbreakable block](block-unbreakable.md)
- [Remove a block collision shape](block-collision.md)
- [Require a correct tool for drops](block-tool.md)
- [Set a jump factor](block-jump.md)
- [Set a map color](block-map.md)
- [Set a movement speed factor](block-speed.md)
- [Set blast resistance](block-resistance.md)
- [Set block friction](block-friction.md)
- [Set block hardness](block-hardness.md)
- [Set falling block dust color](block-falling-color.md)
- [Tag a block and its item](block-tag.md)
- [Tag only the block item](block-tagitem.md)
- [Tag only the block](block-tagblock.md)
- [Turn off the correct tool requirement](block-tool-option.md)

### Block sounds

- [Set a sound type by name](block-sound.md)
- [Use crop block sounds](block-crop-sound.md)
- [Use glass block sounds](block-glass-sound.md)
- [Use grass block sounds](block-grass-sound.md)
- [Use gravel block sounds](block-gravel-sound.md)
- [Use no block sounds](block-no-sound.md)
- [Use sand block sounds](block-sand-sound.md)
- [Use stone block sounds](block-stone-sound.md)
- [Use wood block sounds](block-wood-sound.md)

### Block types

- [Register a button](block-type-button.md)
- [Register a cardinal block](block-type-cardinal.md)
- [Register a crop](block-type-crop.md)
- [Register a door](block-type-door.md)
- [Register a falling block](block-type-falling.md)
- [Register a fence gate](block-type-fence-gate.md)
- [Register a fence](block-type-fence.md)
- [Register a pillar](block-type-pillar.md)
- [Register a pressure plate](block-type-pressure-plate.md)
- [Register a slab](block-type-slab.md)
- [Register a trapdoor](block-type-trapdoor.md)
- [Register a wall](block-type-wall.md)
- [Register carpet](block-type-carpet.md)
- [Register stairs](block-type-stairs.md)
- [Set a button press duration](block-button-time.md)
- [Set a pressure plate interval](block-plate-time.md)
- [Use oak behavior for a button](block-wood-button.md)
- [Use oak behavior for a pressure plate](block-wood-pressure-plate.md)

### Controls and client events

- [Register a key binding](register-key.md)

### Creative tabs

- [Change a creative tab](creative-tab-contents.md)

### Crops

- [Allow farmers to plant seeds](block-crop-plant.md)
- [Choose a crop age limit](block-crop-age.md)
- [Choose a crop harvest](block-crop-drop.md)
- [Keep a crop at its current age](block-crop-static.md)
- [Omit seeds from mature crop drops](block-crop-no-seeds.md)
- [Set a crop outline](block-crop-shape.md)
- [Set a crop survival rule](block-crop-soil.md)
- [Set crop growth from bone meal and random ticks](block-crop-growth.md)
- [Set the harvest count](block-crop-count.md)
- [Skip the crop seed item](block-crop-item.md)
- [Use beetroot crop outlines](block-crop-beetroot.md)
- [Use carrot crop outlines](block-crop-carrot.md)
- [Use potato crop outlines](block-crop-potato.md)
- [Use wheat crop outlines](block-crop-wheat.md)

### Effects and potions

- [Add an effect attribute modifier](mob-effect-modifier.md)
- [Add an explicit effect instance](potion-explicit.md)
- [Add Speed to a potion](potion-basic.md)
- [Choose a neutral effect category](mob-effect-category.md)
- [Combine two potion effects](potion-multiple.md)
- [Register a beneficial effect](mob-effect-beneficial.md)
- [Register a harmful effect](mob-effect-harmful.md)
- [Register a mob effect](register-a-mob-effect.md)
- [Register a potion](register-a-potion.md)
- [Register an instant effect](mob-effect-instant.md)
- [Run an effect tick callback](mob-effect-tick.md)
- [Set a potion amplifier](potion-level.md)
- [Set a potion duration](potion-time.md)
- [Set an effect color](mob-effect-color.md)
- [Set potion visibility](potion-particles.md)
- [Set the potion icon flag](potion-icon.md)
- [Supply a hidden potion effect](potion-hidden.md)
- [Turn off instant application](mob-effect-toggle.md)

### Fluid registration

- [Add a fluid tag](fluid-tag.md)
- [Allow source conversion](fluid-source.md)
- [Choose a fluid translation key](fluid-description.md)
- [Disable drowning](fluid-drown.md)
- [Disable entity pushing](fluid-push.md)
- [Disable swimming](fluid-swim.md)
- [Enable boat support](fluid-boat.md)
- [Enable extinguishing](fluid-extinguish.md)
- [Enable hydration](fluid-hydrate.md)
- [Make a fluid emit light](fluid-light.md)
- [Scale fluid motion](fluid-motion.md)
- [Set a fall distance modifier](fluid-fall.md)
- [Set a fluid path type](fluid-path.md)
- [Set a fluid’s screen and block overlays](fluid-overlays.md)
- [Set an adjacent path type](fluid-adjacent.md)
- [Set fluid blast resistance](fluid-resistance.md)
- [Set fluid density](fluid-density.md)
- [Set fluid rarity](fluid-rarity.md)
- [Set fluid temperature](fluid-temperature.md)
- [Set fluid tick interval](fluid-tick.md)
- [Set fluid viscosity](fluid-viscosity.md)
- [Set slope search distance](fluid-slope.md)
- [Set textures and tint on a fluid type](fluid-type-textures.md)
- [Set the level decrease](fluid-decrease.md)
- [Skip bucket registration](fluid-bucket.md)
- [Skip fluid block registration](fluid-block.md)
- [Tint a custom fluid](tint-a-flowing-fluid.md)

### Food builders

- [Add a food effect](item-effect.md)
- [Build food properties](item-meal.md)
- [Make a fast snack](item-quick.md)
- [Remove a food effect](item-remove-effect.md)
- [Require hunger to eat](item-edible.md)
- [Set eating time](item-eat-time.md)
- [Set food values](item-food.md)

### Fuel and composting

- [Set an item burn time](item-fuel.md)

### Item modifications

- [Add a custom item name](item-modify-name.md)
- [Add damage resistance](item-modify-add-resist.md)
- [Add default glint](item-modify-glint.md)
- [Add default lore](item-modify-lore.md)
- [Change an item stack size](change-item-stack-size.md)
- [Change an item translation key](item-modify-key.md)
- [Change default firework duration](item-modify-rocket.md)
- [Change default rarity](item-modify-rarity.md)
- [Change nutrition and saturation](item-modify-food.md)
- [Change the crafting remainder](item-modify-remainder.md)
- [Change the durability limit](item-modify-durability.md)
- [Change the stack limit](item-modify-stack.md)
- [Clear damage resistance](item-modify-clear-resistance.md)
- [Disable repair by combining](item-modify-repair.md)
- [Hide additional item details](item-modify-hidden.md)
- [Hide the default tooltip](item-modify-hide.md)
- [Include dye in the tooltip](item-modify-dyed-tooltip.md)
- [Make a tool unbreakable](item-modify-unbreakable.md)
- [Read an existing default component](item-modify-read.md)
- [Remove a default component](item-modify-remove.md)
- [Replace the default item name](item-modify-item-name.md)
- [Set a component directly](item-modify-components.md)
- [Set a default base color](item-modify-base.md)
- [Set a default container lock](item-modify-lock.md)
- [Set a default container loot table](item-modify-loot.md)
- [Set a default leather dye](item-modify-dyed.md)
- [Set a default loot table seed](item-modify-seed.md)
- [Set a default map color](item-modify-map-color.md)
- [Set a default repair cost](item-modify-repair-cost.md)
- [Set a goat horn instrument](item-modify-instrument.md)
- [Set a note block sound](item-modify-note.md)
- [Set block entity data](item-modify-block-data.md)
- [Set both lore lists](item-modify-styled-lore.md)
- [Set bucket entity data](item-modify-bucket.md)
- [Set damage resistance](item-modify-resist.md)
- [Set default block properties](item-modify-state.md)
- [Set default custom data](item-modify-data.md)
- [Set default model data](item-modify-model.md)
- [Set default potion contents](item-modify-potion-contents.md)
- [Set default tool properties](item-modify-tool.md)
- [Set food properties from an object](item-modify-food-object.md)
- [Set initial damage](item-modify-damage.md)
- [Set spawn egg data](item-modify-entity.md)
- [Set the default potion ID](item-modify-potion-id.md)
- [Show the unbreakable property](item-modify-unbreakable-tooltip.md)

### Item registration

- [Add an item tooltip](item-tooltip.md)
- [Add an item](add-item.md)
- [Add cactus damage immunity](item-immune.md)
- [Allow walking on powder snow](item-snow.md)
- [Calculate dropped item lifespan](item-dynamic-life.md)
- [Check an item ability](item-action.md)
- [Check gaze protection](item-gaze-check.md)
- [Check the stack for piglin neutrality](item-piglin-check.md)
- [Check the stack for powder snow](item-snow-check.md)
- [Choose a crafting remainder](item-remainder.md)
- [Choose a durability bar color](item-color.md)
- [Choose a jukebox song](item-jukebox.md)
- [Choose item rarity](item-rarity.md)
- [Compute a name from a stack](item-custom-name.md)
- [Disable combining items for repair](item-repair.md)
- [Give an item a glint](item-glow.md)
- [Give an item durability](item-durability.md)
- [Limit damage to cactus damage](item-only.md)
- [Make an item unstackable](item-single.md)
- [Register a fire-resistant item](item-fire.md)
- [Reject cactus damage](item-damage.md)
- [Remove fire resistance](item-fire-option.md)
- [Return a bucket after crafting](item-crafting.md)
- [Set a stack limit](item-stack.md)
- [Set an item component](item-component.md)
- [Set dropped item lifespan](item-lifespan.md)
- [Set durability bar width](item-width.md)
- [Set gaze protection](item-gaze.md)
- [Set piglin neutrality](item-piglin.md)
- [Set shears durability](tool-shears.md)
- [Set the use animation](item-animation.md)
- [Set the use duration](item-duration.md)

### Models and textures

- [Check the block entity renderer event](block-renderer-event.md)
- [Check the entity renderer registry event](entity-renderer-event.md)
- [Register conditional model properties](model-properties.md)
- [Tint an item texture](tint-an-item-texture.md)

### Screens and tooltips

- [Check the menu screen registry event](menu-screen-event.md)

### Script lifecycle

- [Run a startup lifecycle script](run-a-startup-lifecycle-script.md)

### Scripting basics

- [Global object](../scripting/global.md)

### Smithing templates

- [Describe smithing ingredients](template-ingredients.md)
- [Describe what a smithing template applies to](template-applies-to.md)
- [Set armor icons for a smithing template](template-armor-icons.md)
- [Set axe icon for a smithing template](template-axe-icon.md)
- [Set boots icon for a smithing template](template-boots-icon.md)
- [Set chestplate icon for a smithing template](template-chestplate-icon.md)
- [Set crystal icons for a smithing template](template-crystal-icons.md)
- [Set custom addition icon for a smithing template](template-add-ingredients-slot-icon.md)
- [Set custom base icon for a smithing template](template-add-applies-to-slot-icon.md)
- [Set diamond icon for a smithing template](template-diamond-icon.md)
- [Set dust icon for a smithing template](template-dust-icon.md)
- [Set emerald icon for a smithing template](template-emerald-icon.md)
- [Set equipment icons for a smithing template](template-equipment-icons.md)
- [Set helmet icon for a smithing template](template-helmet-icon.md)
- [Set hoe icon for a smithing template](template-hoe-icon.md)
- [Set ingot and crystal icons for a smithing template](template-ingot-and-crystal-icons.md)
- [Set ingot icon for a smithing template](template-ingot-icon.md)
- [Set lapis icon for a smithing template](template-lapis-icon.md)
- [Set leggings icon for a smithing template](template-leggings-icon.md)
- [Set pickaxe icon for a smithing template](template-pickaxe-icon.md)
- [Set quartz icon for a smithing template](template-quartz-icon.md)
- [Set shard icon for a smithing template](template-shard-icon.md)
- [Set shovel icon for a smithing template](template-shovel-icon.md)
- [Set smithing template icons and hints](smithing-slot-icons.md)
- [Set sword icon for a smithing template](template-sword-icon.md)
- [Set the smithing addition slot description](template-ingredients-slot-description.md)
- [Set the smithing base slot description](template-applies-to-slot-description.md)
- [Set tool icons for a smithing template](template-tool-icons.md)

### Sound and particles

- [Register a sound event](register-a-sound-event.md)

### Tool materials

- [Register a tool tier](register-a-tool-tier.md)
- [Set a tool repair tag](tool-repair.md)
- [Set the incorrect drops tag](tool-drops.md)
- [Set tool enchantability](tool-enchantability.md)
- [Set tool mining speed](tool-mining.md)
- [Set tool tier durability](tool-durability.md)

### Translations

- [Change a mod name in tooltips](custom-mod-name.md)

### Villagers and job sites

- [Choose a villager work sound](villager-profession-sound.md)
- [Choose point of interest states](point-of-interest-type-states.md)
- [Configure a point of interest](point-of-interest-type-limits.md)
- [Select a job site by ID](villager-profession-id.md)
- [Select job sites by tag](villager-profession-tag.md)
- [Set a secondary villager job site](villager-profession-secondary.md)
- [Set villager requested items](villager-profession-request.md)
