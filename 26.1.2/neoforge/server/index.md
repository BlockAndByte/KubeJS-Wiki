---
title: Server scripts
topic_id: core.server.index
kind: directory
folders:
  - server_scripts
section: Server scripts
directory: true
---

Put these scripts in `kubejs/server_scripts/` inside your Minecraft instance.

Use server scripts to change recipes, respond to player actions, and control what happens in the world.

## Articles

### Add recipes

- [Add a blasting recipe](add-blasting-recipe.md)
- [Add a campfire cooking recipe](add-campfire-recipe.md)
- [Add a furnace smelting recipe](add-smelting-recipe.md)
- [Add a recipe from JSON](add-custom-recipe.md)
- [Add a shaped recipe](add-shaped-recipe.md)
- [Add a shapeless recipe](add-shapeless-recipe.md)
- [Add a smithing transform](add-smithing-recipe.md)
- [Add a smithing trim](add-a-smithing-trim.md)
- [Add a smoking recipe](add-smoking-recipe.md)
- [Add a stonecutting recipe](add-stonecutting-recipe.md)
- [Use an item tag in a recipe](use-an-item-tag-in-a-recipe.md)

### Advancements

- [Check advancement display data](server-advancement-display.md)
- [Check an advancement](player-advancement.md)
- [Find a child advancement](server-advancement-children.md)
- [Get an advancement icon](server-advancement-icon.md)
- [Grant and revoke an advancement](player-advancement-cycle.md)
- [Read advancement display text](server-advancement-text.md)
- [Read an advancement description](server-advancement-description.md)
- [Read an advancement parent](server-advancement-parent.md)
- [Read an advancement title](server-advancement-title.md)

### Attributes

- [Add to movement speed](entity-speed-add.md)
- [Apply an attribute modifier](player-attribute.md)
- [Scale base movement speed](entity-speed-scale.md)
- [Scale total movement speed](entity-speed-total.md)
- [Set base movement speed](entity-speed-base.md)

### Block entities

- [Find a block by its entity](level-barrel.md)
- [Inspect a barrel block entity](world-barrel.md)
- [Read back barrel data](world-entity-data.md)

### Block entity callbacks

- [Handle a block entity tick](handle-block-entity-tick.md)

### Block entity storage

- [Read a barrel inventory](world-slots.md)

### Block events

- [Cancel a block left click](cancel-a-block-left-click.md)
- [Cancel block drops](cancel-block-drops.md)
- [Change block drops and experience](change-drops.md)
- [Change the pick block result](pick-block.md)
- [Detect power switching off](detector-off.md)
- [Detect power switching on](detector-on.md)
- [Detect sand landing](sand-stop.md)
- [Detect sand starting to fall](sand-start.md)
- [Detect trampled farmland](farmland-trampled.md)
- [Handle a main-hand block click](handle-main-hand-block-click.md)
- [Log a broken block](log-breaking.md)
- [Log a random block tick](random-block-tick.md)
- [Log block placement](log-placement.md)
- [Track detector power changes](detector-change.md)

### Block registration

- [Check a block without waterlogging](../startup/block-traits-dry.md)
- [Check a full opaque block](../startup/block-traits-solid.md)
- [Check collision with fullBlock disabled](../startup/block-traits-full.md)
- [Check cutout block behavior](../startup/block-traits-cutout.md)
- [Check cutout occlusion](../startup/block-traits-occlusion.md)
- [Check for an empty collision shape](../startup/block-traits-empty.md)
- [Check for waterlogging support](../startup/block-traits-water.md)
- [Check occlusion with opaque disabled](../startup/block-traits-opaque.md)
- [Check the wooden door type](../startup/block-traits-wood.md)
- [Check translucent block behavior](../startup/block-traits-translucent.md)
- [Combine two separate outline boxes](../startup/block-traits-join.md)
- [Give a block a half-height collision box](../startup/block-traits-thin.md)
- [Measure a half-height outline](../startup/block-traits-box.md)
- [Read the collision height of a low block](../startup/block-traits-collision.md)
- [Read the default solid block behavior](../startup/block-traits-plain.md)

### Block state properties

- [Change a block state in memory](block-state.md)
- [Check skylight propagation](guide-light-glass-skylight.md)
- [Check the solid rendering flag](guide-light-stone-solid.md)
- [Combine block matches without counting duplicates](combine-block-matches.md)
- [Count distinct blocks across matching states](count-matching-blocks.md)
- [List the possible states of an oak log](list-block-states.md)
- [Read a block’s light emission](guide-light-glowstone-emission.md)
- [Read a log axis](world-state.md)
- [Read block directions](block-facing.md)
- [Read light dampening](guide-light-stone-dampening.md)
- [Rotate and mirror a stair state](rotate-mirror-stairs.md)
- [Set the axis of a log](world-states.md)

### Change recipes

- [Remove a recipe after loading](remove-a-recipe-after-load.md)
- [Remove a recipe](remove-recipe.md)
- [Replace a recipe input](replace-recipe-input.md)
- [Replace a recipe output](replace-recipe-output.md)

### Colors

- [Build an RGBA color](text-color.md)
- [Format an RGBA value](text-rgba.md)
- [Read a color by name](text-color-map.md)
- [Read a packed RGB value](text-format-get-rgb.md)
- [Read a signed ARGB value](text-format-get-argb.md)
- [Read Minecraft text colors](text-colors.md)
- [Read the firework color value](text-format-firework.md)

### Commands

- [Add a player command](add-a-player-command.md)
- [Add a public command](add-a-public-command.md)
- [Check for a command exception](guide-commands-exception.md)
- [Check for parsing errors](guide-commands-errors.md)
- [Check for the command’s block location](guide-commands-block.md)
- [Check the command player’s head slot](guide-commands-equipment.md)
- [Check the command player’s undead flag](guide-commands-undead.md)
- [Check the command registration environment](guide-collections-command-single.md)
- [Compare the command entity and player](guide-commands-entity.md)
- [Count parsed command nodes](guide-commands-node.md)
- [Count the command player’s active effects](guide-commands-effects.md)
- [Create a command reply on demand](guide-commands-lazy.md)
- [Get the argument type helpers](guide-collections-command-arguments.md)
- [Get the built-in suggestion helpers](guide-collections-command-suggest.md)
- [Get the command builder class](guide-collections-command-commands.md)
- [Get the command’s level](guide-commands-level.md)
- [Get the player running a public command](guide-commands-player.md)
- [Observe a server command](observe-a-server-command.md)
- [Read a command literal](guide-collections-command-literal.md)
- [Read a command name and its input](guide-commands-input.md)
- [Read a public command’s ID](guide-commands-id.md)
- [Read the command parser’s input](guide-commands-parse.md)
- [Read the command parser’s position](guide-commands-remaining.md)
- [Read the command source’s player name](guide-commands-source.md)
- [Register a command with an argument](register-a-command-with-an-argument.md)
- [Restore a command’s parse results](guide-commands-reset.md)
- [Run a player command silently](player-cmd-silent.md)
- [Run a player command](player-cmd.md)

### Console

- [Check whether debug lines will print](util-console-debug-output.md)
- [Check whether the console is muted](util-console-muted.md)
- [Filter diagnostic lines before logging](filter-diagnostic-lines.md)
- [Read the current script line](util-console-line.md)
- [Read the debug flag](util-console-debug.md)
- [Read the file logging flag](util-console-file.md)
- [Read the logger name](util-console-logger.md)

### Creative tabs

- [Find a creative tab](util-tab.md)

### Data components

- [Add fire resistance to a stack](guide-parts-resistance.md)
- [Build a component map](data-component-map.md)
- [Build a component patch](data-component-patch.md)
- [Check component map conversion](data-component-check-map.md)
- [Check component patch conversion](data-component-check-patch.md)
- [Check for a specific modifier](guide-parts-modifier.md)
- [Check for item attribute modifiers](guide-parts-attribute.md)
- [Check the old fire resistance switch](guide-parts-fire-before.md)
- [Compare hoe speed modifiers](guide-parts-speed.md)
- [Count items inside a bundle](guide-parts-bundle.md)
- [Create a stack with the unbreakable component](guide-parts-unbreakable.md)
- [Create a stack without attribute modifiers](guide-parts-modifiers.md)
- [Inspect a visual component patch](data-component-visual.md)
- [Parse a component ID](data-component-read-type.md)
- [Read a bracketed component map](data-component-read-map.md)
- [Read a bracketed component patch](data-component-read-patch.md)
- [Read a component equality predicate](data-component-predicate.md)
- [Read a custom name component](read-item-name-component.md)
- [Read a modifier by its ID](guide-parts-read.md)
- [Read a tool’s base speed modifier](guide-parts-default.md)
- [Read the component value type](data-component-info.md)
- [Reset the components of an item stack](stack-reset-components.md)
- [Resolve a component type](data-component-type.md)
- [Serialize a component map](data-component-map-text.md)
- [Serialize a component patch](data-component-patch-text.md)
- [Set a component by ID](stack-set-component.md)
- [Set a filled map’s color component](guide-parts-map.md)
- [Set a player head’s note block sound](guide-parts-sound.md)
- [Set a repair cost component](guide-parts-cost.md)
- [Set a stack limit at creation](guide-parts-stack.md)
- [Set an item name at creation](guide-parts-name.md)
- [Set count and components together](stack-components.md)
- [Set nutrition on a stack](guide-parts-food.md)
- [Store boolean model data](stack-model-boolean.md)
- [Store color model data](stack-model-color.md)
- [Store entity data in a bucket](guide-parts-bucket.md)
- [Store float model data](stack-model-float.md)
- [Store string model data](stack-model-string.md)
- [Use an empty component map](data-component-empty-map.md)
- [Use an empty component patch](data-component-empty-patch.md)
- [Wrap a damage component](data-component-wrap.md)

### Data generation

- [Generate a loot table](generate-a-loot-table.md)
- [Generate a recipe from data](generate-a-recipe-from-data.md)
- [Generate an advancement](generate-an-advancement.md)
- [Register a configured feature](register-a-configured-feature.md)

### Data helpers

- [Build a list and a map](util-list.md)
- [Clear a counting map](util-reset.md)
- [Convert JSON through Java objects and NBT](convert-json-java-nbt.md)
- [Count items by name](util-count.md)

### Data maps

- [Inspect a data map value](data-item.md)
- [Inspect data map entries](data-map.md)
- [Look up a data map by ID](data-types.md)
- [Read a composting chance](data-compost.md)
- [Set a biome villager type](set-a-biome-villager-type.md)
- [Set a copper oxidation target](set-a-copper-oxidation-target.md)
- [Set a copper waxing target](set-a-copper-waxing-target.md)
- [Set a dungeon spawner weight](set-dungeon-spawner-weight.md)
- [Set a parrot imitation](set-a-parrot-imitation.md)
- [Set a raid hero gift](set-a-raid-hero-gift.md)
- [Set a vibration frequency](set-a-vibration-frequency.md)

### Dropped items

- [Clear the pickup delay](entity-drop-instant.md)
- [Disable item pickup](entity-drop-never.md)
- [Drop a diamond hoe relative to a player](level-drop-at.md)
- [Prevent item despawning](entity-drop-keep.md)
- [Read the time until despawn](entity-drop-countdown.md)
- [Set an item entity lifespan](entity-drop-life.md)
- [Set the default pickup delay](entity-drop-delay.md)
- [Set the time until despawn](entity-drop-remaining.md)

### Edit tags

- [Add blocks to a tag](add-block-tag-entries.md)
- [Add items to a tag](add-item-tag-entries.md)
- [Call removeAll from a tag event](guide-collections-clear-event.md)
- [Call removeAll on a tag wrapper](guide-collections-clear-wrapper.md)
- [Remove an item from a tag](remove-item-tag-entry.md)
- [Remove one entry from a tag](guide-collections-clear-remove.md)
- [Replace a tag after adding an entry](guide-collections-clear-replace.md)

### Entity effects

- [Add a default effect](entity-effect-simple.md)
- [Check for an active effect](entity-effect-active.md)
- [Check if an effect can apply](entity-effect-applicable.md)
- [Clear active effects](entity-effect-clear.md)
- [Control ambient effects and particles](entity-effect-visible.md)
- [Count active effects](entity-effect-list.md)
- [Read the effect map](entity-effect-map.md)
- [Set an active effect amplifier](entity-effect-amplifier.md)
- [Set an active effect duration](entity-effect-timed.md)

### Entity events

- [Change incoming entity damage](change-incoming-entity-damage.md)
- [Check the damage source entities after damage](guide-mobevents-afterhurt-attacker.md)
- [Check the damage source entities before damage](guide-mobevents-beforehurt-attacker.md)
- [Check the damage source entities during loot drops](guide-mobevents-drops-attacker.md)
- [Check the damage source entities on death](guide-mobevents-death-attacker.md)
- [Check the recent hit flag for drops](guide-mobevents-drops-recent.md)
- [Compare a spawn event’s level with the entity’s level](guide-mobevents-checkspawn-level.md)
- [Get the entity drop list](guide-mobevents-drops-list.md)
- [Handle an entity death](handle-an-entity-death.md)
- [Handle an entity spawn](handle-an-entity-spawn.md)
- [Handle entity damage](handle-entity-damage.md)
- [Handle entity drops](handle-entity-drops.md)
- [Inspect the spawner wrapper](guide-mobevents-checkspawn-spawner.md)
- [Read a spawn check’s block](guide-mobevents-checkspawn-block.md)
- [Read the damage amount after a hit resolves](guide-mobevents-afterhurt-damage.md)
- [Read the damage amount before a hit resolves](guide-mobevents-beforehurt-damage.md)
- [Read the damage type after damage](guide-mobevents-afterhurt-source.md)
- [Read the damage type before damage](guide-mobevents-beforehurt-source.md)
- [Read the damage type during loot drops](guide-mobevents-drops-source.md)
- [Read the damage type on death](guide-mobevents-death-source.md)
- [Read the entity during a spawn check](guide-mobevents-checkspawn-entity.md)
- [Read the entity type after damage](guide-mobevents-afterhurt-entity.md)
- [Read the entity type before damage](guide-mobevents-beforehurt-entity.md)
- [Read the entity type during loot drops](guide-mobevents-drops-entity.md)
- [Read the entity type on death](guide-mobevents-death-entity.md)
- [Read the spawner’s world generation flag](guide-mobevents-checkspawn-worldgen.md)
- [Read why a chicken spawned](guide-mobevents-checkspawn-reason.md)
- [Track a chicken spawn check](spawn-check.md)

### Entity helpers

- [Add motion to an entity](entity-alias-add-vector.md)
- [Change entity motion](entity-motion.md)
- [Check the undead entity type tag](entity-undead.md)
- [Clear an entity fire timer](entity-alias-clear-fire.md)
- [Compare a mob's name and type](read-custom-mob-name.md)
- [Compare entity teams](entity-alias-same-team.md)
- [Find an entity after changing dimensions](../planned/cross-dimension-transfer.md)
- [Identify a living entity](entity-types.md)
- [Inspect an entity team](entity-team.md)
- [Measure a distance between entities](entity-alias-distance-to.md)
- [Measure distances from an entity](entity-distance.md)
- [Measure squared entity distance](entity-alias-distance-squared.md)
- [Move an entity in its level](entity-teleport-level.md)
- [Move an unspawned entity](entity-teleport.md)
- [Read an entity name](entity-name.md)
- [Read an entity script type](entity-script-type.md)
- [Read an entity UUID](entity-alias-uuid.md)
- [Read entity NBT](entity-nbt.md)
- [Read the causing entity](entity-alias-source-actual.md)
- [Read the direct entity](entity-alias-source-direct.md)
- [Read the entity type object](entity-alias-registry-type.md)
- [Read the horizontal facing](entity-alias-face.md)
- [Read the NeoForge entity data compound](entity-alias-forge.md)
- [Replace motion with a vector](entity-alias-vector.md)
- [Set and read equipment](entity-gear.md)
- [Set body yaw](entity-alias-body-yaw.md)
- [Set entity coordinates](entity-position.md)
- [Set entity pitch](entity-alias-pitch.md)
- [Set entity rotation](entity-rotate.md)
- [Set entity yaw](entity-alias-yaw.md)
- [Set maximum health](entity-health-limit.md)
- [Snap an entity to a block position](entity-alias-snap.md)
- [Start a hand swing](entity-swing.md)
- [Swing the off hand](entity-offhand-swing.md)
- [Toggle entity glow](entity-alias-glow.md)

### Entity lists

- [Append entities from another list](guide-collections-group-append.md)
- [Check an empty entity list](check-empty-entity-list.md)
- [Combine entity list predicates](guide-collections-group-overlap.md)
- [Copy an entity list](guide-collections-group-copy.md)
- [Filter a list by entity type](guide-collections-group-type.md)
- [Filter entities by distance](guide-collections-group-distant.md)
- [Filter entities with a predicate](guide-collections-group-include.md)
- [Find entities inside a box](level-nearby.md)
- [Read the first entity in a list](guide-collections-group-first.md)
- [Refresh an entity search after removal](entity-search-refresh.md)
- [Select item entities from a list](guide-collections-group-drop.md)
- [Select players from an entity list](guide-collections-group-players.md)

### Entity spawning

- [Create a chicken at a block](world-create.md)
- [Create an entity with a spawn reason](level-create-reason.md)
- [Create entities from the level](entity-create.md)
- [Spawn a chicken at a chosen position](level-spawn.md)

### Experience

- [Add experience levels](player-levels.md)
- [Add experience points](player-experience.md)
- [Change levels after adding points](player-xp-mix.md)
- [Read a player\u2019s experience](player-xp.md)
- [Set an experience level](player-set-level.md)
- [Set experience points](player-set-points.md)

### Filter recipes

- [Check whether a recipe produces an item](guide-matches-result.md)
- [Check whether a recipe uses an ingredient](guide-matches-input.md)
- [Exclude recipes with a filter](exclude-recipe-matches.md)
- [Filter a recipe by input and output](guide-matches-input-sand.md)
- [Filter recipe IDs by pattern](filter-recipe-ids-by-pattern.md)
- [Filter recipes by input](filter-recipes-by-input.md)
- [Filter recipes by output](filter-recipes-by-output.md)
- [Filter recipes by type](filter-recipes-by-type.md)
- [Match any of several recipe filters](match-any-recipe-filter.md)

### Find recipes and helpers

- [Check whether a recipe exists](contains-recipe.md)
- [Count a filtered recipe stream](recipe-stream.md)
- [Count matching recipes](count-recipes.md)
- [Find crafting ingredients by tag](find-crafting-input-tag.md)
- [Find items in a crafting input](search-crafting-input.md)
- [Find matching recipe IDs](find-recipe-ids.md)
- [Find matching recipe objects](find-recipes.md)
- [Look up a recipe helper](look-up-recipe-helper.md)
- [Run a callback for matching recipes](for-each-recipe.md)
- [Use a namespaced recipe helper](use-namespaced-recipe-helper.md)

### Fluid stacks

- [Check the minimum fluid quantity](fluid-format-short.md)
- [Compare fluid stacks](compare-fluid-stacks.md)
- [Copy a fluid stack with a different amount](fluid-copy-amount.md)
- [Copy a fluid stack](fluid-copy.md)
- [Detect an unknown fluid ID](fluid-format-missing.md)
- [Filter fluids by namespace or name](fluid-pattern.md)
- [Inspect fluid registry keys](fluid-registry.md)
- [Look up a fluid type](fluid-types.md)
- [Match fluid components exactly](fluid-component-match.md)
- [Match fluid components](fluid-filter.md)
- [Measure water and lava stacks](fluid-amounts.md)
- [Name a fluid stack](fluid-data.md)
- [Parse a fluid amount](fluid-format-sized.md)
- [Parse a water ingredient](fluid-format-string.md)
- [Read a fluid amount from text](fluid-parse-units.md)
- [Read a fluid holder](fluid-holder.md)
- [Read a fluid ingredient from a string reader](fluid-format-read.md)
- [Read a parsed fluid amount](fluid-format-decode.md)
- [Read one fluid from a longer string](fluid-read-token.md)
- [Require a minimum amount of water](fluid-threshold.md)
- [Save and restore fluid data with NBT](fluid-codec.md)
- [Set a fluid ingredient amount](fluid-sized.md)
- [Test a fluid ingredient](fluid-test.md)
- [Test parsed water against lava](fluid-format-water-test.md)
- [Use fractions of a bucket](fluid-fractions.md)

### Food and drink

- [Apple leaves nothing behind](entity-consume-apple.md)
- [Beetroot soup leaves a bowl](entity-consume-beetroot-soup.md)
- [Check an apple\u2019s stack and effect count](entity-consume-default.md)
- [Check for a missing food component](entity-consume-nonfood.md)
- [Count effects after a golden apple](entity-consume-boost.md)
- [Dried kelp leaves nothing behind](entity-consume-dried-kelp.md)
- [Golden apple leaves nothing behind](entity-consume-golden-apple.md)
- [Honey bottle leaves a glass bottle](entity-consume-honey-bottle.md)
- [Honey clears an active poison effect](entity-consume-sick.md)
- [Honey leaves an active speed effect](entity-consume-keep.md)
- [Milk bucket leaves an empty bucket](entity-consume-milk-bucket.md)
- [Milk clears an active speed effect](entity-consume-clean.md)
- [Mushroom stew leaves a bowl](entity-consume-mushroom-stew.md)
- [Rabbit stew leaves a bowl](entity-consume-rabbit-stew.md)
- [Read an apple\u2019s nutrition](entity-consume-nutrition.md)
- [Read an apple\u2019s saturation](entity-consume-saturation.md)
- [Read the always-edible flag on a golden apple](entity-consume-goldfull.md)
- [Read the always-edible flag on an apple](entity-consume-plainfull.md)
- [Read the apple use animation](entity-consume-ordinary.md)
- [Read the duration of an absent effect](entity-consume-empty.md)
- [Read the honey bottle use animation](entity-consume-bottle.md)
- [Read the use duration of a honey bottle](entity-consume-honey.md)
- [Read the use duration of an apple](entity-consume-duration.md)
- [Read the use duration of dried kelp](entity-consume-fast.md)
- [Suspicious stew leaves a bowl](entity-consume-suspicious-stew.md)
- [Three apples leave two after one use](entity-consume-stack.md)
- [Three honey bottles leave two after one use](entity-consume-honey-stack.md)

### Food builders

- [Check whether an apple has a container](food-traits-empty.md)
- [Count chorus fruit status effect groups](food-traits-chorus.md)
- [Count configured food effect groups](food-traits-speed.md)
- [Count effects after removing Speed](food-traits-remove.md)
- [Count effects inside a golden apple group](food-traits-count.md)
- [Count golden apple effect groups](food-traits-gold.md)
- [Identify the effect left after removal](food-traits-remaining.md)
- [Override a fast eating time](food-traits-reset.md)
- [Read a configured eating time](food-read-seconds.md)
- [Read a food effect\u2019s amplifier](food-traits-amplifier.md)
- [Read a food effect\u2019s duration](food-traits-duration.md)
- [Read a food effect\u2019s probability](food-traits-probability.md)
- [Read an apple\u2019s eating time](food-read-apple.md)
- [Read the configured food container](food-read-bowl.md)
- [Read the container for honey](food-traits-honey.md)
- [Read the container for milk](food-traits-milk.md)
- [Read the container for mushroom stew](food-traits-stew.md)
- [Read the eating time for dried kelp](food-traits-kelp.md)
- [Read the fast eating time](food-read-fast.md)
- [Read the poisonous potato effect chance](food-traits-potato.md)

### Fuel and composting

- [Remove a compostable item](remove-a-compostable-item.md)
- [Remove a furnace fuel](remove-a-furnace-fuel.md)
- [Set a compostable item](set-a-compostable-item.md)
- [Set a furnace fuel](set-a-furnace-fuel.md)

### Health and hunger

- [Add exhaustion](player-exhaustion.md)
- [Add food and saturation](player-meal.md)
- [Read a player\u2019s food level](player-food.md)
- [Restore a player\u2019s health](player-heal.md)

### Identifiers

- [Apply the KubeJS namespace](util-id-kube.md)
- [Build a resource path](util-id-resource.md)
- [Check an identifier type](util-id-key.md)
- [Choose a default namespace with a flag](util-id-default-flag.md)
- [Create a KubeJS identifier](util-id-kjs.md)
- [Create a Minecraft identifier](util-id-mc.md)
- [Encode an identifier for a URL](util-id-url.md)
- [Expand an unqualified identifier](util-id-default.md)
- [Read an identifier from a string reader](util-id-reader.md)
- [Read an identifier namespace](util-id-namespace.md)
- [Read an identifier path](util-id-path.md)
- [Read and format a UUID](util-uuid.md)
- [Shorten a KubeJS identifier](util-id-short.md)
- [Shorten a Minecraft identifier](util-id-reduce.md)
- [Validate an identifier](util-id-valid.md)

### Ingredients

- [Accept either ingredient](ingredient-or.md)
- [Change an ingredient count](ingredient-count.md)
- [Check matching support for a stick or diamond](ingredient-format-union.md)
- [Check matching support for a stick](ingredient-format-simple.md)
- [Check matching support for oak in the planks tag](ingredient-format-intersect.md)
- [Check matching support for planks except oak](ingredient-format-except.md)
- [Check matching support for the planks tag](ingredient-format-tag.md)
- [Check possible ingredient values](ingredient-like.md)
- [Check the ingredient type for a stick or diamond](ingredient-format-union-custom.md)
- [Check the ingredient type for a stick](ingredient-format-simple-custom.md)
- [Check the ingredient type for oak in the planks tag](ingredient-format-intersect-custom.md)
- [Check the ingredient type for planks except oak](ingredient-format-except-custom.md)
- [Check the ingredient type for the planks tag](ingredient-format-tag-custom.md)
- [Compare component filters](ingredient-strict.md)
- [Exclude an item from a tag](ingredient-except.md)
- [Get an ingredient tag](ingredient-instance-tag.md)
- [Get the first matching stack](ingredient-instance-first.md)
- [Get the tag key of an ingredient](ingredient-key.md)
- [Intersect two ingredients](ingredient-and.md)
- [List matching items from two tool tags](combine-tool-tags.md)
- [Match item components](ingredient-data.md)
- [Parse an ingredient from a reader](ingredient-read.md)
- [Parse an ingredient string](ingredient-parse.md)
- [Read a single ingredient from JSON](ingredient-json.md)
- [Read ingredient display stacks](ingredient-stacks.md)
- [Require planks from a tag](ingredient-sized-tag.md)
- [Serialize an ingredient with NBT operations](ingredient-json-string.md)
- [Test stack sizes](ingredient-sugar.md)
- [Write lava as flat ingredient JSON](ingredient-format-lava-flat.md)
- [Write lava as nested ingredient JSON](ingredient-format-lava-nested.md)
- [Write water as flat ingredient JSON](ingredient-format-water-flat.md)
- [Write water as nested ingredient JSON](ingredient-format-water-nested.md)

### Inventories

- [Capture and restore inventory contents](player-snapshot.md)
- [Check both hands for an item](player-held.md)
- [Check for a missing item](inventory-local-find-missing.md)
- [Check if an inventory is mutable](inventory-local-mutable.md)
- [Check stored inventory snapshots](server-snapshots.md)
- [Check whether a slot accepts a stack](inventory-local-validate.md)
- [Check whether a slot accepts or releases items](check-slot-permissions.md)
- [Clear all slots](inventory-local-clear-all.md)
- [Clear matching stacks](inventory-local-clear-match.md)
- [Count a single item type](inventory-local-count-items.md)
- [Count all items in a container](inventory-local-count-all.md)
- [Count items and occupied slots](inventory-count.md)
- [Count occupied slots](inventory-local-occupied.md)
- [Count slots containing an item](inventory-local-occupied-match.md)
- [Equip an item in each hand](player-hands.md)
- [Find a matching item slot](inventory-local-find-match.md)
- [Find the container behind a barrel](inventory-container.md)
- [Find the first occupied slot](inventory-local-find-first.md)
- [Give a diamond hoe](player-give.md)
- [Give an item in hand](player-give-hand.md)
- [Insert without choosing a slot](inventory-local-insert-any.md)
- [Inspect barrel slots](inventory-check.md)
- [Inspect the inventory change listener](player-listener.md)
- [Mark the inventory changed](player-update.md)
- [Preview a slot insertion](inventory-local-simulate-insert.md)
- [Preview an extraction](inventory-local-simulate-extract.md)
- [Read and restore the cursor stack](player-cursor.md)
- [Read player inventory sizes](player-inventory.md)
- [Read the container contents](inventory-local-contents.md)
- [Read the inventory dimensions](inventory-local-dimensions.md)
- [Read the open inventory](player-grid.md)
- [Read the slot limit](inventory-local-limit.md)
- [Select a hotbar slot](player-slot.md)
- [Set entity equipment](player-equipment.md)
- [Simulate inserting a stack](inventory-insert.md)
- [Simulate removing an item](inventory-extract.md)

### Item events

- [Cancel an item toss](cancel-an-item-toss.md)
- [Deny an item pickup](deny-an-item-pickup.md)
- [Detect a first left click](first-left.md)
- [Detect a first right click](first-right.md)
- [Handle a crafted item](handle-a-crafted-item.md)
- [Handle a destroyed item](handle-a-destroyed-item.md)
- [Handle a smelted item](handle-a-smelted-item.md)
- [Handle an item interaction with an entity](handle-an-item-entity-interaction.md)
- [Handle an item pickup](handle-an-item-pickup.md)
- [Handle an item right click](handle-an-item-right-click.md)
- [Track eating an apple](eat-apple.md)

### Item stacks

- [Add item lore](stack-lore.md)
- [Check an enchantment level](stack-enchant.md)
- [Check an unknown item name](stack-lookup.md)
- [Check possible item stack values](stack-like.md)
- [Check two lore arrays](stack-arrays.md)
- [Check whether an item exists](stack-exists.md)
- [Choose the string overload for an item lookup](stack-find-string.md)
- [Color a line of lore](stack-styled-lore.md)
- [Compare an item stack with an ID or another stack](stack-compare-values.md)
- [Convert a stack to an ingredient](stack-ingredient.md)
- [Copy a stack with a new count](stack-count.md)
- [Copy enchantments](stack-copy.md)
- [Count item types](stack-types.md)
- [Create a sized ingredient](stack-sized.md)
- [Create a stack of two items](stack-amount.md)
- [Dye a leather chestplate](stack-dye.md)
- [Find the highest populated item tint layer](inspect-tint-layers.md)
- [Hide an item tooltip](stack-hide-tooltip.md)
- [Hide attribute modifiers in tooltip data](stack-hide-additional.md)
- [Hide the dye color in tooltip data](stack-dye-tooltip.md)
- [Inspect default harvest speed](stack-speed.md)
- [Look up a block item](stack-block.md)
- [Look up an item by name](stack-find.md)
- [Name an item stack](stack-name.md)
- [Override the enchantment glint](stack-glint.md)
- [Parse a stack string](stack-item-parser.md)
- [Parse an item stack from JSON](stack-item-json.md)
- [Read a stack with a string reader](stack-item-reader.md)
- [Read an ingredient and tag key](stack-first.md)
- [Read an item ID](stack-identity.md)
- [Rebuild a diamond hoe with a stack codec](round-trip-stack-codec.md)
- [Resolve a NeoForge item ability](stack-ability.md)
- [Set a chest loot seed](stack-loot-seed.md)
- [Set a chest loot table](stack-loot-table.md)
- [Set a custom name](stack-custom-name.md)
- [Set a shield base color](stack-base-color.md)
- [Set entity data on a spawn egg](stack-entity-data.md)
- [Set firework flight duration](stack-rocket.md)
- [Set item damage](stack-damage.md)
- [Set item lore](stack-set-lore.md)
- [Set item rarity](stack-rarity.md)
- [Store a container lock](stack-lock.md)
- [Store a swiftness potion](stack-potion.md)
- [Store block state properties](stack-state.md)
- [Store custom data](stack-custom-data.md)

### JSON helpers

- [Build JSON values](json-build.md)
- [Compare JSON hashes](json-hash.md)
- [Copy a JSON object](json-copy.md)
- [Read a JSON number](json-number.md)
- [Read JSON text](json-parse.md)
- [Write and read a temporary JSON file](temporary-json-file.md)

### Jukebox songs

- [Check jukebox duration and comparator limits](validate-song-data.md)
- [Choose a jukebox sound](reg-song-sound.md)
- [Set a jukebox comparator signal](reg-song-signal.md)
- [Set a jukebox song description](reg-song-description.md)
- [Set a jukebox song length](reg-song-duration.md)

### Level and server events

- [Check the loaded level’s registry stream](guide-access-level-count.md)
- [Confirm the loaded level is the Overworld](guide-access-level-dimension.md)
- [Get registry access from a level event](guide-access-level-registries.md)
- [Get the server from a level event](guide-access-level-server.md)
- [Read the loaded level](guide-access-level-level.md)
- [Record an event after an explosion](after-explosion.md)
- [Record an event before an explosion](before-explosion.md)
- [Run a script on a level tick](on-level-tick.md)
- [Run a script when a level loads](on-level-load.md)
- [Run a script when a level saves](on-level-save.md)
- [Run a script when a level unloads](on-level-unload.md)
- [Run a script when the server unloads](on-server-unload.md)

### Level helpers

- [Check which clock setTime changes](level-time-check.md)
- [List players in the current level](level-players.md)
- [Read game rules by ID](read-level-game-rules.md)
- [Read level game time](level-game-counter.md)
- [Read the level script side](level-runtime-side.md)

### Math and positions

- [Approach a target angle](math-turn.md)
- [Bound a range of blocks](math-blockbox.md)
- [Convert degrees and radians](math-angle.md)
- [Create a bounding box](math-box.md)
- [Create identity matrices](math-matrix.md)
- [Create position vectors](math-vectors.md)
- [Interpolate between values](math-lerp.md)
- [Limit and round numbers](math-limit.md)
- [Locate the center of a block](world-center.md)
- [Offset a block position](world-offset.md)
- [Read direction yaw](math-direction-yaw.md)
- [Read the pitch of a direction](math-direction-pitch.md)
- [Read the step vector of a direction](math-direction-steps.md)
- [Read two direction indices](math-direction-index.md)
- [Round a position to a block](math-block.md)

### Mod information

- [Check the loaded mod map](util-mod-list.md)
- [Look up mod information](util-mod-info.md)
- [Read a mod identifier](util-mod-id.md)
- [Read a mod name](util-mod-name.md)
- [Read a mod version](util-mod-version.md)

### Modifiers

- [Change recipe ingredients and results](change-recipe-ingredients.md)
- [Consume a crafting ingredient](consume-a-crafting-ingredient.md)
- [Customize a crafting remainder](customize-a-crafting-remainder.md)
- [Damage a crafting ingredient](damage-a-crafting-ingredient.md)
- [Disable recipe mirroring](disable-recipe-mirroring.md)
- [Group recipes](group-recipes.md)
- [Hide recipe notifications](hide-recipe-notifications.md)
- [Keep a crafting ingredient](keep-a-crafting-ingredient.md)
- [Merge recipe JSON](merge-recipe-json.md)
- [Modify a crafting result](modify-a-crafting-result.md)
- [Recipe modifiers by type](recipe-modifier-guide.md)
- [Return an item from crafting](return-an-item-from-crafting.md)
- [Set a recipe category](set-a-recipe-category.md)
- [Set a recipe field](set-a-recipe-field.md)
- [Set a recipe ID](set-a-recipe-id.md)
- [Set cooking experience](set-cooking-experience.md)
- [Set cooking time](set-cooking-time.md)

### NBT

- [Build a compound tag](nbt-compound.md)
- [Build a list tag](nbt-list.md)
- [Convert a tag to a value](nbt-convert.md)
- [Create decimal tags](nbt-decimals.md)
- [Create integer tags](nbt-integers.md)
- [Quote strings for text NBT](guide-quotes-id.md)

### NeoForge events

- [Listen to a NeoForge event](listen-to-a-neoforge-event.md)

### Network messages

- [Receive client data](receive-player-data.md)

### Notifications

- [Build a text notification](text-notice-message.md)
- [Build a titled notification](text-notice-title.md)
- [Check notification text shadow](text-notice-shadow.md)
- [Check the default notification icon](text-notice-icon.md)
- [Read optional notification colors](text-notice-colors.md)
- [Read the default notification duration](text-notice-duration.md)
- [Send a chat message](player-tell.md)
- [Send a notification object](player-toast-data.md)
- [Send a player notification](player-toast.md)
- [Send a status message](player-message.md)

### Painting variants

- [Check painting size limits](validate-painting-size.md)
- [Reuse a vanilla painting asset](reg-painting-asset.md)
- [Set a painting author](reg-painting-author.md)
- [Set a painting title](reg-painting-title.md)
- [Set painting dimensions](reg-painting-size.md)

### Persistent data

- [Check persistent data after a restart](../planned/server-restart-data.md)
- [Read persistent entity data](entity-persistent.md)

### Platform

- [Check for data generation](util-data-generation.md)
- [Check the active mod loader](util-loader.md)
- [Check the development environment](util-development.md)
- [Check the physical client environment](util-client.md)
- [Read the current thread name](util-thread.md)
- [Read the loader name](util-platform.md)
- [Read the pack mode](util-pack-mode.md)

### Player events

- [Change a chat component](chat.md)
- [Decorate a chat component](decorate-chat.md)
- [Inspect a player clone](clone.md)
- [Inspect a player respawn](respawn.md)
- [Inspect a stage addition](stage-added.md)
- [Inspect a stage removal](stage-removed.md)
- [Log a player advancement](advancement.md)
- [Log a player joining](login.md)
- [Log a player leaving](logout.md)
- [Run every 100 player ticks](player-tick.md)
- [Track a chest closing](chest-close.md)
- [Track a chest opening](chest-open.md)
- [Track a feather entering a slot](inventory-slot.md)
- [Track a menu closing](inventory-close.md)
- [Track a menu opening](inventory-open.md)

### Player heads

- [Create a head from a skin hash](stack-head-hash.md)
- [Create a named player head](stack-head.md)
- [Set a Base64 head profile](stack-head-base64.md)
- [Set a player head texture URL](stack-head-url.md)

### Player helpers

- [Apply an item cooldown](player-cooldown.md)
- [Apply held item wear](player-wear-held.md)
- [Apply helmet wear](player-wear-equip.md)
- [Boost gliding movement](player-flight.md)
- [Check a grounded elytra boost](player-glide.md)
- [Check line of sight](player-sight.md)
- [Check player type](player-type.md)
- [Check the local-player flag](player-self.md)
- [Check the player spawn helper](player-spawn-check.md)
- [Find a player by name in the current dimension](lookup-normalized-name.md)
- [Look for nearby players](world-players.md)
- [Read a player profile](player-profile.md)
- [Read player movement speed](player-speed-read.md)
- [Read player stages](player-stage.md)
- [Search for a chicken in the player\u2019s line of sight](player-menu-ray.md)
- [Set a respawn location](player-spawn.md)
- [Temporarily switch a Survival player to Creative](player-mode.md)
- [Trace a player\u2019s view](player-ray.md)

### Player menus

- [Add a button to a menu](player-menu-button.md)
- [Change the row count of a chest menu](player-menu-change-rows.md)
- [Choose a chest menu slot by position](player-menu-lookup.md)
- [Close a server menu](player-menu-dismiss.md)
- [Configure a chest menu slot](player-menu-slot.md)
- [Count inventory clicks in a chest menu](player-menu-inventory-clicks.md)
- [Fill three adjacent chest menu slots](player-menu-slots.md)
- [Handle a double click in a chest menu](player-menu-double-clicked.md)
- [Handle a hotbar swap in a chest menu](player-menu-swapped.md)
- [Handle a left click in a chest menu](player-menu-left-clicked.md)
- [Handle a middle click in a chest menu](player-menu-middle-clicked.md)
- [Handle a right click in a chest menu](player-menu-right-clicked.md)
- [Handle a shift-left click in a chest menu](player-menu-shift-left-clicked.md)
- [Handle a shift-right click in a chest menu](player-menu-shift-right-clicked.md)
- [Handle the drop key in a chest menu](player-menu-thrown.md)
- [Open a nine-slot chest menu](../planned/chest-screen-delivery.md)
- [Open a one-row chest menu](player-chest.md)
- [Open a two-row inventory](player-menu-rows.md)
- [Open an inventory menu](player-menu-inventory.md)
- [Read the current menu](player-menu.md)
- [Read the position of a clicked menu slot](player-menu-click-position.md)
- [Refresh a chest menu or open a new page](player-menu-refresh.md)
- [Set inventory menu dimensions](player-menu-size.md)

### Player permissions

- [Check operator status](player-operator.md)
- [Check permission levels](player-permission.md)
- [Read a player's permission thresholds](permission-thresholds.md)

### Player statistics

- [Add to a player statistic](player-stat-add.md)
- [Check the jump statistic](stat-jump.md)
- [Read block and entity statistics](stat-blocks.md)
- [Read item use statistics](stat-items.md)
- [Read player activity totals](stat-mobs.md)
- [Read player damage statistics](stat-damage.md)
- [Read player movement statistics](player-stats.md)
- [Read player time counters](stat-timers.md)
- [Read the jump statistic](util-stat.md)
- [Read the server statistics counter](player-counter-read.md)

### Recipe components

- [Allow a list or one value](recipe-part-single.md)
- [Allow conditional lists and single values](recipe-part-either-list.md)
- [Build a bounded double component](recipe-part-double.md)
- [Build a bounded float component](recipe-part-float.md)
- [Build a bounded int component](recipe-part-int.md)
- [Build a bounded long component](recipe-part-long.md)
- [Build a conditional list](recipe-part-conditional.md)
- [Build a list component](recipe-part-list.md)
- [Build a map component](recipe-part-map.md)
- [Build a pattern key component](recipe-part-pattern.md)
- [Check an empty ingredient list](recipe-part-empty.md)
- [Check the ignored flag](recipe-part-ignored.md)
- [Combine two component types](recipe-part-union.md)
- [Compare object component constructors](compare-object-builders.md)
- [Enable a list condition](recipe-part-conditional-flag.md)
- [Enable a single value on a list](recipe-part-self.md)
- [Inspect the empty-list rule](recipe-part-allow-empty.md)
- [Read a list element type](recipe-part-list-type.md)
- [Read an ingredient component type](recipe-part-type.md)
- [Reuse a component codec](recipe-part-codec.md)

### Recipe helpers

- [Check a recipe namespace](recipe-namespace.md)
- [Check for an empty recipe group](guide-matches-group.md)
- [Check special recipe flags by serializer](inspect-special-flags.md)
- [Check the original smelting result](recipe-original-glass.md)
- [Check whether a recipe changed](recipe-changed.md)
- [Compare recipe type functions](recipe-function.md)
- [Count recipe input fields](guide-matches-inputs.md)
- [Count recipe output fields](guide-matches-outputs.md)
- [Describe a recipe conversion](recipe-summary.md)
- [Get the recipe from its match context](guide-matches-record.md)
- [Get the recipe path](recipe-path.md)
- [Inspect input component values](recipe-inputs.md)
- [Inspect output component values](recipe-outputs.md)
- [List recipe output fields](recipe-output-names.md)
- [Look up the recipe serializer](recipe-serializer.md)
- [Read a recipe match context’s registry operations](guide-matches-ops.md)
- [Read a recipe value with a schema key](guide-matches-key.md)
- [Read a recipe’s cooking time in ticks](guide-matches-time.md)
- [Read a recipe’s type ID](guide-matches-type.md)
- [Read an existing recipe ID](recipe-ensure-id.md)
- [Read original ingredients](recipe-original-ingredients.md)
- [Read the original cooking time](recipe-original.md)
- [Read the original recipe JSON](recipe-original-json.md)
- [Read the original result](recipe-original-result.md)
- [Read the recipe group](recipe-get-group.md)
- [Read the recipe serializer key](recipe-type-key.md)

### Recipe registration

- [Override a special recipe flag](override-a-special-recipe-flag.md)
- [Register a recipe mapping](register-a-recipe-mapping.md)

### Recipe schemas

- [Add a local schema setter](recipe-shape-op.md)
- [Add a recipe constructor](recipe-shape-constructor.md)
- [Build a two-field schema](recipe-shape-two.md)
- [Calculate the schema ID of a recipe](recipe-shape-build-id.md)
- [Check for a missing schema field](recipe-schema-optional.md)
- [Check generated constructors](recipe-schema-generated.md)
- [Check schema functions](recipe-shape-functions.md)
- [Check schema visibility](recipe-schema-visibility.md)
- [Check that a recipe schema has keys](guide-matches-schema.md)
- [Check whether a field is always written](recipe-shape-key-write.md)
- [Check whether a field is excluded](recipe-shape-key-excluded.md)
- [Check which fields are optional](recipe-optional-fields.md)
- [Choose an ID field](recipe-shape-unique-id.md)
- [Choose several ID fields](recipe-shape-unique-ids.md)
- [Count included recipe keys](recipe-shape-included.md)
- [Count input fields](recipe-schema-inputs.md)
- [Count output fields](recipe-schema-outputs.md)
- [Count recipe constructors](recipe-schema-constructors.md)
- [Count recipe post-processors](recipe-schema-processors.md)
- [Count required arguments](recipe-schema-required.md)
- [Find an ingredient schema key](recipe-schema-key.md)
- [Find the primary cooking time function](recipe-primary.md)
- [List aliases for cooking time](recipe-names.md)
- [List cooking time functions](recipe-functions.md)
- [List fields used for unique recipe IDs](recipe-shape-unique.md)
- [List recipe schema fields](recipe-keys.md)
- [List the two-argument constructor fields](recipe-constructor-fields.md)
- [Override a constructor value](recipe-shape-override.md)
- [Override a local schema type](recipe-shape-type.md)
- [Read a recipe key role](recipe-shape-key-role.md)
- [Read field roles](recipe-roles.md)
- [Read input field positions](recipe-input-index.md)
- [Register a recipe schema](register-a-recipe-schema.md)

### Recipe viewer

- [Add a recipe viewer entry](add-viewer-entry.md)
- [Add recipe viewer information](viewer-information.md)
- [Define recipe viewer subtypes](viewer-subtypes.md)
- [Group recipe viewer entries](group-viewer-entries.md)
- [Remove a recipe viewer category](remove-viewer-category.md)
- [Remove a recipe viewer entry](remove-viewer-entry.md)
- [Remove recipes from a viewer](remove-viewer-recipes.md)
- [Request complete entry removal](remove-viewer-entry-completely.md)

### Registries

- [Access the registry condition context](guide-access-context.md)
- [Check if a registry map is a copy](inspect-registry-copy.md)
- [Check membership in an item tag](reg-tag.md)
- [Check whether the block registry has entries](guide-access-blocks.md)
- [Check whether the item registry has entries](guide-access-items.md)
- [Compare tag loading with tag membership](guide-access-planks.md)
- [Compare two ways to find the block registry](guide-access-registry.md)
- [Count available registries](guide-access-list.md)
- [Count registered items](reg-size.md)
- [Find a sound by ID](util-registry.md)
- [Get the underlying registry access](guide-access-access.md)
- [Inspect the fallback registry key](reg-key.md)
- [Locate the item stack parsing cache](guide-access-cache.md)
- [Look up a registered block](block-lookup.md)
- [Look up the item registry by key](guide-access-lookup.md)
- [Read a tag\u2019s values and keys](reg-values.md)
- [Read registry access](reg-access.md)
- [Read the generic damage source ID](guide-access-damage.md)
- [Read the registry behind a tag](reg-holders.md)
- [Resolve an item registry entry](reg-entry.md)
- [Sample entries from a tag](reg-sample.md)
- [Select an item with a seed](reg-random.md)
- [Wrap the item registry by ID](guide-access-wrapper.md)

### Scheduling

- [Cancel a pending server task by ID](scheduler-cancel-id.md)
- [Cancel a pending task](server-task-cancel.md)
- [Cancel a scheduled task by ID](server-task-cancel-id.md)
- [Cancel a task during the same tick](scheduler-order.md)
- [Read a background calculation](util-async.md)
- [Repeat a task every two ticks](server-task-repeat-ticks.md)
- [Repeat a task on a timer](server-task-repeat-time.md)
- [Reschedule a task](server-task-again.md)
- [Reschedule with a new delay](server-task-delay.md)
- [Reset a private task queue](scheduler-reset.md)
- [Run a background task](util-finish.md)
- [Run code on a tick interval](run-code-on-a-tick-interval.md)
- [Schedule a callback after a duration](server-task-time.md)
- [Schedule a callback in ticks](server-task-ticks.md)
- [Schedule a repeating server callback](schedule-a-repeating-server-callback.md)
- [Schedule a server callback](schedule-a-server-callback.md)

### Scripting basics

- [Beans and explicit getters](../scripting/beans.md)
- [Global object](../scripting/global.md)
- [Persistent data](../scripting/persistent-data.md)
- [Script headers](../scripting/headers.md)

### Server helpers

- [Check for a dedicated server](server-dedicated.md)
- [Check the entity iterator](server-entities.md)
- [List connected players](server-players.md)
- [Look up a missing entity](server-entity.md)
- [Look up the Overworld](server-level.md)

### Setup and first steps

- [Your first script](../get-started/first-script.md)

### Specialized recipes

- [Add a fade color to a firework star](recipe-firework-star-fade.md)
- [Clone a written book](recipe-book-cloning.md)
- [Craft a decorated pot](recipe-decorated-pot.md)
- [Craft a firework star](recipe-firework-star.md)
- [Craft firework rockets](recipe-firework-rocket.md)
- [Craft tipped arrows](recipe-tipped-arrow.md)
- [Decorate a shield](recipe-shield-decoration.md)
- [Duplicate a black banner](recipe-black-banner-duplicate.md)
- [Dye a bundle](recipe-black-bundle.md)
- [Dye leather boots](recipe-leather-boots-dyed.md)
- [Extend a map](recipe-map-extending.md)
- [Repair items by crafting](recipe-repair-item.md)

### Strings

- [Check numeric parsing](string-check.md)
- [Check regular expression flags](guide-patterns-flag-i.md)
- [Convert a pattern back to a string](guide-patterns-roundtrip.md)
- [Format an item name](string-case.md)
- [Match a string pattern](util-regex.md)
- [Match a string without regard to case](guide-patterns-match.md)
- [Normalize event names](string-event.md)
- [Parse a regular expression](guide-patterns-parse-simple.md)
- [Parse numbers with a fallback](string-number.md)
- [Read a pattern with a missing delimiter](guide-patterns-unfinished-pattern.md)
- [Read regular expression flag masks](guide-patterns-mask-im.md)

### Tag helpers

- [Check for registry elements during tag loading](guide-collections-tag-count.md)
- [Check tag membership for an oak log](guide-collections-holder-block-positive.md)
- [Check tag membership for oak planks](guide-collections-holder-item-positive.md)
- [Check tag membership for water](guide-collections-holder-fluid-positive.md)
- [Create a biome tag key](tag-key-biome.md)
- [Create a block tag key](tag-key-block.md)
- [Create a fluid tag key](tag-key-fluid.md)
- [Create a mob type tag key](tag-key-entitytype.md)
- [Create an item tag key](tag-key-item.md)
- [Get the event that owns a tag wrapper](guide-collections-tag-event.md)
- [Look up an element ID during tag loading](guide-collections-tag-stick.md)
- [Read a tag wrapper’s identifier](guide-collections-tag-id.md)
- [Read tag keys for an oak log](guide-collections-holder-block-keys.md)
- [Read tag keys for oak planks](guide-collections-holder-item-keys.md)
- [Read tag keys for water](guide-collections-holder-fluid-keys.md)
- [Read tags by block state](tag-stream-byblockstate.md)
- [Read tags by block](tag-stream-byblock.md)
- [Read tags by entity type](tag-stream-byentitytype.md)
- [Read tags by entity](tag-stream-byentity.md)
- [Read tags by fluid](tag-stream-byfluid.md)
- [Read tags by item stack](tag-stream-byitemstack.md)
- [Read tags by item](tag-stream-byitem.md)

### Text components

- [Add a web link](text-click-link.md)
- [Add hover text](text-hover.md)
- [Attach a command to text](text-click-run.md)
- [Build action labels](text-icons-actions.md)
- [Build arithmetic labels](text-icons-arithmetic.md)
- [Build component labels](text-icons-components.md)
- [Build dynamic text components](text-special.md)
- [Build information and warning messages](text-warn.md)
- [Build resource labels](text-icons-types.md)
- [Build status labels](text-icons-status.md)
- [Clear a text color](text-clear-color.md)
- [Create a file click event](text-click-file.md)
- [Create item lore](text-lore.md)
- [Create plain text](text-literal.md)
- [Format text from a tag](text-tag.md)
- [Insert a small space](text-icons-space.md)
- [Inspect styled text and siblings](text-structure.md)
- [Join text components](text-join.md)
- [Link to a book page](text-click-page.md)
- [Read nested text components](iterate-text-components.md)
- [Resolve a translation with translatable](text-translatable.md)
- [Resolve a translation with translate](text-translate.md)
- [Select an icon from a boolean](text-icons-boolean.md)
- [Set a clipboard action](text-click-copy.md)
- [Set a font](text-font.md)
- [Set shift-click insertion text](text-insertion.md)
- [Suggest a command](text-click-suggest.md)
- [Toggle bold text](text-bold.md)
- [Toggle italic text](text-italic.md)
- [Toggle obfuscated text](text-obfuscated.md)
- [Toggle strikethrough text](text-strikethrough.md)
- [Toggle underlined text](text-underlined.md)
- [Walk a sequence of components](text-iterate.md)

### Time and durations

- [Add ticks to an instant](guide-clock-add.md)
- [Advance an instant by a tick count](guide-clock-add-unit.md)
- [Convert a duration string to milliseconds](guide-clock-wrap.md)
- [Convert one tick to milliseconds](guide-clock-millis.md)
- [Format a duration as ticks](guide-clock-single.md)
- [Format elapsed milliseconds](guide-clock-format-short.md)
- [Inspect the tick unit](guide-clock-precision.md)
- [Measure ticks between instants](guide-clock-between.md)
- [Parse duration strings](guide-clock-parse-1m-5s.md)
- [Read a duration in its own unit](guide-clock-units.md)
- [Read a duration in ticks](guide-clock-count.md)
- [Read a temporal amount](guide-clock-temporal.md)
- [Read an integer tick count](guide-clock-integer.md)
- [Read the system clock](util-time.md)
- [Subtract ticks from an instant](guide-clock-subtract.md)
- [Use a zero-length duration](guide-clock-zero.md)

### Tool materials

- [Change a copied iron material drops](util-material-set-drops.md)
- [Change a copied iron material durability](util-material-set-durability.md)
- [Change a copied iron material enchantability](util-material-set-enchantability.md)
- [Change a copied iron material repair](util-material-set-repair.md)
- [Change a copied iron material speed](util-material-set-speed.md)
- [Change a copied iron tier drops](util-tier-set-drops.md)
- [Change a copied iron tier durability](util-tier-set-durability.md)
- [Change a copied iron tier enchantability](util-tier-set-enchantability.md)
- [Change a copied iron tier repair](util-tier-set-repair.md)
- [Change a copied iron tier speed](util-tier-set-speed.md)
- [Compare tool material damage bonuses](compare-damage-bonuses.md)
- [Read iron material drops](util-material-drops.md)
- [Read iron material durability](util-material-durability.md)
- [Read iron material enchantability](util-material-enchantability.md)
- [Read iron material repair](util-material-repair.md)
- [Read iron material speed](util-material-speed.md)
- [Read iron tier drops](util-tier-drops.md)
- [Read iron tier durability](util-tier-durability.md)
- [Read iron tier enchantability](util-tier-enchantability.md)
- [Read iron tier repair](util-tier-repair.md)
- [Read iron tier speed](util-tier-speed.md)

### Utilities

- [Cache a calculated value](util-lazy.md)
- [Read a time-limited value](util-expire.md)
- [Repeat a random sequence](util-random.md)

### Verification tools

- [Check whether a mod is loaded](../verification/check-whether-a-mod-is-loaded.md)
- [Check whether a mod is loaded](util-mod-check.md)

### Version checks

- [Read the game version number](util-version-number.md)
- [Read the game version string](util-version-string.md)
- [Read the KubeJS build version](util-kube-version.md)
- [Read the Minecraft version](util-game-version.md)

### World blocks

- [Find neighboring blocks](world-neighbors.md)
- [Inspect possible log drops](world-drops.md)
- [Locate the clicked block](player-level.md)
- [Read a block dimension and biome](world-dimension.md)
- [Read light and sky access](world-light.md)
- [Replace a gold block with an oak log](world-replace.md)
- [Test block predicates](world-filter.md)

### World effects

- [Choose an explosion particle and sound](explosion-particles.md)
- [Create a visual lightning bolt](level-flash.md)
- [Launch a firework above a block](level-rocket.md)
- [Send happy villager particles](level-particles.md)
- [Send particles with the limiter override](level-force-particles.md)
- [Set the player associated with a visual bolt](level-flash-player.md)
