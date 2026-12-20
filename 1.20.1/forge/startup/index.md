---
title: "Startup scripts"
topic_id: core.startup.index
kind: directory
directory: true
---

Folder: `kubejs/startup_scripts/`

## Articles

### Recipe serializers

- [Accept a fluid or item in one field](schema-mixed.md)
- [Add a deserialized shaped recipe](../server/add-deserialized-recipe.md)
- [Add a recipe constructor](schema-add-constructor.md)
- [Adjust a recipe double range](double-recipe-range.md)
- [Adjust a recipe float range](float-recipe-range.md)
- [Adjust a recipe int range](int-recipe-range.md)
- [Adjust a recipe long range](long-recipe-range.md)
- [Apply a custom string rule](filtered-string.md)
- [Build a recipe component map](component-map-keys.md)
- [Check a recipe component for empty values](../server/component-empty-check.md)
- [Choose a component from an option](dynamic-component.md)
- [Combine output names in a recipe ID](recipe-output-array-id.md)
- [Compute an optional recipe value](recipe-computed-default.md)
- [Convert a direction to a recipe value](enum-conversion.md)
- [Convert recipe time to ticks](schema-time.md)
- [Copy a recipe component builder](../server/component-copy.md)
- [Count recipe constructors](schema-constructors.md)
- [Count required recipe arguments](schema-arguments.md)
- [Create a pattern key component](component-pattern-key.md)
- [Define a recipe alias](recipe-alias.md)
- [Exclude an optional recipe argument](exclude-optional-key.md)
- [Give a recipe key other names](schema-key-alias.md)
- [Identify a recipe component role](component-roles.md)
- [Identify optional keys in a recipe description](component-description.md)
- [Identify the built-in recipe default](../server/recipe-optional-default.md)
- [Identify the registry behind a tag key](tag-component-registry.md)
- [Keep a single value in an array](component-array.md)
- [Limit a recipe number to a range](schema-range.md)
- [Look up a mapped recipe function](../server/recipe-mapping-lookup.md)
- [Look up a recipe component value](../server/lookup-component-value.md)
- [Look up a recipe namespace](recipe-namespace.md)
- [Map a recipe alias by resource ID](resource-recipe-alias.md)
- [Normalize a recipe ID](schema-normalize-id.md)
- [Read a direction as an enum](schema-enum.md)
- [Read a fluid in a recipe component](schema-fluid.md)
- [Read a recipe constructor and change its values](../server/schema-factory-values.md)
- [Read an item by registry ID](schema-registry.md)
- [Read an item in a recipe component](schema-item.md)
- [Read and write alternate recipe keys](../server/recipe-alias-io.md)
- [Read and write tag identifiers](schema-tag.md)
- [Read negative recipe values](schema-negative.md)
- [Read the order of combined components](component-role-order.md)
- [Register a basic recipe schema](basic-recipe-keys.md)
- [Register a schema under another ID](register-recipe-schema.md)
- [Rename a recipe field on read and write](component-simple-map.md)
- [Replace a compound component input](../server/component-input.md)
- [Replace a compound component output](../server/component-output.md)
- [Reuse the original component key](../server/recipe-component-key-identity.md)
- [Round-trip a compound recipe value](../server/component-roundtrip.md)
- [Select a component by its keys](../server/component-priority.md)
- [Select a recipe component registry](registry-component-lookup.md)
- [Store the output count beside the item ID](../server/output-count-field.md)
- [Transform a component after writing](component-map-out.md)
- [Transform a component before reading](component-map-in.md)
- [Transform both sides of a recipe component](component-map-both.md)
- [Validate a recipe map](component-map-validation.md)
- [Validate a recipe string](schema-string.md)
- [Write a block state in a recipe schema](schema-block-state.md)
- [Write a scaled recipe duration](time-scale.md)
- [Write a single value without brackets](component-scalar.md)

### Ingredients

- [Choose when to create a custom ingredient](../server/custom-ingredient-timing.md)

### Items

- [Add tooltip lines during registration](item-tooltip.md)
- [Change a stack limit](stack-size.md)
- [Change food nutrition](apple-nutrition.md)
- [Change fuel burn time](burn-time.md)
- [Change mining speed](dig-speed.md)
- [Choose a music disc sound](disc-sound-event.md)
- [Create a helmet tier](armor-tier.md)
- [Create a pickaxe tier](tool-tier.md)
- [Derive an ID from a registry entry](builder-derived-id.md)
- [Display two variants in a creative tab](tab-variants.md)
- [Give an item a formatted name](formatted-item-name.md)
- [Identify an item's builder](../server/item-origin.md)
- [Name an item based on damage](dynamic-item-name.md)
- [Read an item builder translation key](builder-translation-key.md)
- [Register a furnace fuel](furnace-fuel.md)
- [Register an item](register-item.md)
- [Set a crafting remainder on an item](crafting-remainder.md)
- [Set the durability bar color](item-bar-color.md)
- [Set the durability bar width](item-bar-width.md)
- [Set tool durability](max-damage.md)

### Blocks

- [Apply fall damage on landing](fall-damage.md)
- [Attach a block inventory](tile-attachment.md)
- [Bounce an entity after landing](bounce-entity.md)
- [Bounce entities after a fall](block-bounce.md)
- [Change a block on a random tick](random-tick.md)
- [Change a block’s blast resistance](block-blast-resistance.md)
- [Change a block’s translation key](block-name-key.md)
- [Change a jump factor](jump-factor.md)
- [Change a movement factor](speed-factor.md)
- [Change a property on rotation](rotate-state.md)
- [Change blast resistance](blast-resistance.md)
- [Change block friction](block-friction.md)
- [Change emitted light](light-emission.md)
- [Check a button's click sound](button-sound.md)
- [Check a queued block entity event](../server/queued-block-event.md)
- [Check for a block state property](optional-property.md)
- [Check waterlogging support](legacy-waterlogged.md)
- [Check whether a block is replaceable](default-replacement.md)
- [Check whether an entity suppresses bouncing](suppress-bounce.md)
- [Choose a block render layer](block-render-layer.md)
- [Choose a block type](block-types.md)
- [Choose a block's map color](map-color.md)
- [Choose a detector event ID](detector-id.md)
- [Choose a fence gate sound](gate-sound.md)
- [Choose a note block instrument](instrument.md)
- [Choose a pressure plate sound](plate-sound.md)
- [Choose the first block entity tick](../server/ticker-frequency.md)
- [Choose the item returned by Pick Block](pick-block.md)
- [Choose the maximum crop age](register-crop.md)
- [Choose where to handle a detector signal](../server/detector-sides.md)
- [Control which item can replace a block](replaceable.md)
- [Define a half-height block](block-box.md)
- [Disable block occlusion](block-occlusion.md)
- [Find the builder for a placed block](block-owner.md)
- [Give a block and its item different tags](separate-tags.md)
- [Give an existing block a random tick](vanilla-block-tick.md)
- [Handle right-clicks on a custom block](block-right-click.md)
- [Limit a block item's stack size](block-item-limit.md)
- [Mirror a horizontal facing property](mirror-facing.md)
- [Name a block and its item](block-label.md)
- [Read a block explosion's cause](block-exploded.md)
- [Read a block state during pick block](pick-block-context.md)
- [Read detector transitions](../server/detector.md)
- [Read placement direction and hit position](placement-angles.md)
- [Read the cause of a block explosion](explosion-cause.md)
- [Read the fluid at a placement target](placement-fluid.md)
- [Read the placement context](placement-context.md)
- [Recognize an obsolete block material setting](legacy-material.md)
- [Register a block without an item](no-item.md)
- [Register a block without collision](disable-collision.md)
- [Remove block collision](remove-collision.md)
- [Select a block sound type](sound-type.md)
- [Send block entity data to the client](tile-sync.md)
- [Set a block tint](block-tint.md)
- [Set a crop shape for each age](crop-shape.md)
- [Set a falling block's dust color](dust-color.md)
- [Set an integer block property](integer-block-state.md)
- [Set block hardness](block-hardness.md)
- [Set crop growth and fertilizer gains](crop-growth.md)
- [Set movement factors on a block](block-movement.md)
- [Set velocity after landing](set-landing-speed.md)
- [Set velocity on landing](landing-velocity.md)
- [Set waterlogging during placement](waterlogging.md)
- [Share data across a block or item type](../server/type-data.md)
- [Tick a block entity on both sides](tile-tick-both.md)
- [Tick a block entity on the client](tile-client-tick.md)
- [Update a block entity counter](block-entity-counter.md)
- [Update a block shape during placement](update-shape.md)
- [Use cutout block defaults](cutout.md)
- [Use fractional block bounds](fractional-box.md)
- [Use translucent block defaults](translucent-block.md)

### Using items

- [Handle an early release](release-using.md)
- [Identify who used an item to attack](hurt-enemy-attacker.md)
- [Make an existing item edible](change-food.md)
- [Protect a dropped item from fire](fire-resistant.md)
- [Record the item used to hit a target](hurt-enemy.md)
- [Remove a food effect](food-effects.md)
- [Remove food properties](remove-food.md)
- [Return an item after use](finish-using.md)
- [Start using a custom item](item-use.md)
- [Turn off food properties](food-flags.md)

### Item stacks

- [Compare item stacks without matching count](../server/stack-special-equals.md)
- [Read an item stack as JSON](../server/stack-json.md)

### Fluid stacks

- [Check lighter-than-air behavior](fluid-density.md)
- [Check which fluid builders remain](fluid-optional-builders.md)
- [Choose still and flowing textures](fluid-textures.md)
- [Find the related fluid builders](fluid-builder-links.md)
- [Give a bucket its own tint](bucket-color.md)
- [Omit a fluid bucket and block](fluid-no-bucket.md)
- [Register a fluid](fluid-properties.md)
- [Use the built-in thin fluid textures](thin-fluid.md)

### Equipment

- [Add an attribute to a vanilla tool](add-attribute.md)
- [Add damage against undead targets](undead-bonus.md)
- [Adjust one helmet's armor tier](armor-tier-edit.md)
- [Allow an extra item to accept an enchantment](additional-enchantable.md)
- [Calculate damage protection](enchantment-protection.md)
- [Change armor knockback resistance](armor-knockback.md)
- [Change armor protection](armor-protection.md)
- [Change armor toughness](armor-toughness.md)
- [Change the tier of an existing tool](edit-tier.md)
- [Choose a set of smithing icons](smithing-icon-sets.md)
- [Choose an armor equip sound](armor-equip-sound.md)
- [Choose an iron tool tier](iron-tools.md)
- [Choose template slot icons](smithing-icons.md)
- [Choose which equipment accepts an enchantment](enchantment-category.md)
- [Exclude an enchantment combination](enchantment-compatibility.md)
- [Give a held item a luck bonus](item-modifier.md)
- [Look up a tool tier](../server/tool-tier-lookup.md)
- [Look up an armor material](../server/armor-material-lookup.md)
- [React after an enchanted attack](enchantment-post-attack.md)
- [React after an enchanted wearer is hurt](enchantment-post-hurt.md)
- [Read an equipment tier after registration](equipment-builder-fields.md)
- [Select enchantment equipment slots](enchant-slots.md)
- [Set a smithing slot icon by ID](smithing-custom-icons.md)
- [Set a tool's mining speed](tool-speed.md)
- [Set an attack damage modifier](attack-damage.md)
- [Set an attack speed modifier](attack-speed.md)
- [Set custom shears durability](shears.md)
- [Set enchantment cost limits](enchantment-cost.md)
- [Set the duration of a music disc](music-disc.md)
- [Set the speed baseline of shears](shear-baseline.md)
- [Style smithing template labels](template-styled-labels.md)

### Container inventories

- [Identify who placed a custom block](../server/block-placer-id.md)
- [Open a block inventory on right-click](open-block-inventory.md)
- [Reach an attached inventory](../server/attachment-inventory.md)
- [Restore a block inventory from saved data](../server/inventory-attachment-read.md)
- [Set inventory attachment dimensions](inventory-size-keys.md)

### Registries

- [Add an effect instance to a potion](potion-instance.md)
- [Assign a particle deserializer](particle-deserializer.md)
- [Check a block builder reference](../server/block-builder-reference.md)
- [Check an item builder reference](../server/item-builder-reference.md)
- [Check whether a registry has default tags](default-tag-flag.md)
- [Check whether an item builder registered an item](../server/builder-vs-registration.md)
- [Choose a workstation by tag](profession-tag.md)
- [Choose potion effect parameters](potion.md)
- [Find the translation key shared by a block and its item](block-item-translation-key.md)
- [Identify a builder’s registry](builder-registry-type.md)
- [Read an attachment holder index](attachment-index.md)
- [Read automatic wrapping settings](registry-wrapper-flags.md)
- [Register a custom sound object](custom-object.md)
- [Register a painting variant](painting-variant.md)
- [Register a particle type](particle-type.md)
- [Register a point of interest](poi.md)
- [Register a sound event](sound-event.md)
- [Register a statistic](custom-stat.md)
- [Register a villager profession](profession.md)
- [Register a villager type](villager-type.md)
- [Register an effect category](mob-effect.md)
- [Register an enchantment](enchantment.md)
- [Select workstation block states](poi-states.md)

### Server lifecycle

- [Compare Forge server startup with KubeJS loading](forge-server-starting.md)
- [Listen for Forge setup events](forge-mod-events.md)

### Entities and explosions

- [Choose where to listen for an explosion](../server/explosion-sides.md)
- [Create an explosion at a block](../server/block-explosion.md)
- [Play a sound at an entity](../server/entity-sound.md)

### Biome spawns

- [Add a biome spawn](add-biome-spawn.md)
- [Add a spawn entry using a string](spawn-string.md)
- [Choose a biome spawn category](spawn-category.md)
- [Clear biome spawn lists](remove-all-spawns.md)
- [Clear spawn entries from every biome](remove-every-spawn.md)
- [Filter a spawn entry by biome](biome-spawn-filter.md)
- [Print biome spawn lists](log-spawns.md)
- [Remove a biome spawn](remove-biome-spawn.md)
- [Select a biome tag for spawns](biome-spawn-tag.md)
- [Select all or no biomes](biome-spawn-wildcard.md)

### Players

- [Choose a fallback player](../server/player-selector-fallback.md)
- [Choose player stage storage](override-stage-creation.md)
- [Choose who receives a message](../server/message-audience.md)
- [Find a player by part of a name](../server/player-selector-fuzzy.md)
- [Find an online player by name](../server/player-lookup.md)
- [Keep player data separate](../server/player-data-isolation.md)
- [React when a stage is added](stage-added.md)
- [React when a stage is removed](stage-removed.md)
- [Send a chat message](../server/send-message.md)
- [Send a message to a player list](../server/notify-list.md)
- [Send a status message](../server/status-message.md)

### Living entities

- [Change an attribute while an effect lasts](effect-attribute.md)
- [Listen for a generic Forge event](generic-forge-listener.md)
- [Run a callback on each effect tick](effect-tick.md)

### World generation

- [Choose a generation layer when removing ore](ore-layer.md)
- [Clear a generation step in one biome](remove-feature-layer.md)
- [Compare generation features before and after filtering](feature-logs.md)
- [Print feature lists by generation step](report-features.md)
- [Remove a placed feature across biomes](global-feature.md)
- [Remove a placed feature by ID](remove-feature-id.md)
- [Remove ore by block in one biome](remove-ore.md)
- [Remove placed features from every biome](remove-every-feature.md)
- [Resolve a world generation height](vertical-anchors.md)

### Commands

- [Inspect the main hand](../server/command-hand.md)
- [Inspect the offhand](../server/command-offhand.md)
- [List hotbar items](../server/command-hotbar.md)
- [List the main inventory](../server/command-inventory.md)
- [Open the client diagnostics screen](../client/command-client-errors.md)
- [Reload client scripts](../client/command-reload-scripts.md)
- [Reload language data](../client/command-reload-language.md)
- [Reload startup code](command-reload-startup.md)
- [Reload textures separately](../client/command-reload-textures.md)

### Item tags

- [Remove tag entries by namespace](../server/tag-namespace-remove.md)

### Client lifecycle

- [Check the vanilla pig renderer provider](pig-renderer.md)
- [Handle client initialization](client-init.md)
- [Listen for Forge client setup](forge-client-setup.md)
- [Read the client player's script type](../client/script-type.md)
- [Register a chest renderer provider](chest-renderer.md)
- [Register a menu screen factory](menu-screen.md)

### Input

- [Identify the local player](../client/identify-self.md)
- [Read idle keyboard state](../client/modifier-keys.md)

### Item display

- [Change individual block faces](face-textures.md)
- [Check the creative tab permission flag](creative-tab-restrictions.md)
- [Create a creative inventory tab](create-tab.md)
- [Edit a creative tab](edit-creative-tab.md)
- [Insert an item after a search entry](tab-search-after.md)
- [Insert an item before a visible entry](tab-visible-before.md)
- [Keep a creative item in its parent tab only](tab-parent-only.md)
- [Keep a creative item in search only](tab-search-only.md)
- [Register a model property](model-property.md)
- [Register a model property for all items](global-model-property.md)
- [Rename a creative tab](tab-title.md)
- [Set item texture layers](layered-model.md)
- [Set item textures with JSON](texture-json.md)
- [Supply a complete item model](model-json.md)

### Screen drawing

- [Send a local overlay message](../client/local-overlay.md)
- [Write a local chat line](../client/local-chat.md)

### Utilities

- [Distinguish the two Forge event buses](forge-bus-identity.md)
- [Find the log for a script folder](../server/script-log-file.md)
- [List server event names](../server/event-list.md)
