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

- [Add a blasting recipe](recipes/add-recipes/add-blasting-recipe.md)
- [Add a campfire cooking recipe](recipes/add-recipes/add-campfire-recipe.md)
- [Add a furnace smelting recipe](recipes/add-recipes/add-smelting-recipe.md)
- [Add a recipe from JSON](recipes/add-recipes/add-custom-recipe.md)
- [Add a shaped recipe](recipes/add-recipes/add-shaped-recipe.md)
- [Add a shapeless recipe](recipes/add-recipes/add-shapeless-recipe.md)
- [Add a smithing transform](recipes/add-recipes/add-smithing-recipe.md)
- [Add a smithing trim](recipes/add-recipes/add-a-smithing-trim.md)
- [Add a smoking recipe](recipes/add-recipes/add-smoking-recipe.md)
- [Add a stonecutting recipe](recipes/add-recipes/add-stonecutting-recipe.md)
- [Use an item tag in a recipe](recipes/add-recipes/use-an-item-tag-in-a-recipe.md)

### Advancements

- [Check advancement display data](players/advancements/server-advancement-display.md)
- [Check an advancement](players/advancements/player-advancement.md)
- [Find a child advancement](players/advancements/server-advancement-children.md)
- [Get an advancement icon](players/advancements/server-advancement-icon.md)
- [Grant and revoke an advancement](players/advancements/player-advancement-cycle.md)
- [Read advancement display text](players/advancements/server-advancement-text.md)
- [Read an advancement description](players/advancements/server-advancement-description.md)
- [Read an advancement parent](players/advancements/server-advancement-parent.md)
- [Read an advancement title](players/advancements/server-advancement-title.md)

### Attributes

- [Add to movement speed](players/attributes/entity-speed-add.md)
- [Apply an attribute modifier](players/attributes/player-attribute.md)
- [Scale base movement speed](players/attributes/entity-speed-scale.md)
- [Scale total movement speed](players/attributes/entity-speed-total.md)
- [Set base movement speed](players/attributes/entity-speed-base.md)

### Block entities

- [Find a block by its entity](blocks/block-entities/level-barrel.md)
- [Inspect a barrel block entity](blocks/block-entities/world-barrel.md)
- [Read back barrel data](blocks/block-entities/world-entity-data.md)

### Block entity callbacks

- [Handle a block entity tick](blocks/block-entity-callbacks/handle-block-entity-tick.md)

### Block entity storage

- [Read a barrel inventory](blocks/block-entity-storage/world-slots.md)

### Block events

- [Cancel a block left click](blocks/block-events/cancel-a-block-left-click.md)
- [Cancel block drops](blocks/block-events/cancel-block-drops.md)
- [Change block drops and experience](blocks/block-events/change-drops.md)
- [Change the pick block result](blocks/block-events/pick-block.md)
- [Detect power switching off](blocks/block-events/detector-off.md)
- [Detect power switching on](blocks/block-events/detector-on.md)
- [Detect sand landing](blocks/block-events/sand-stop.md)
- [Detect sand starting to fall](blocks/block-events/sand-start.md)
- [Detect trampled farmland](blocks/block-events/farmland-trampled.md)
- [Handle a main-hand block click](blocks/block-events/handle-main-hand-block-click.md)
- [Log a broken block](blocks/block-events/log-breaking.md)
- [Log a random block tick](blocks/block-events/random-block-tick.md)
- [Log block placement](blocks/block-events/log-placement.md)
- [Track detector power changes](blocks/block-events/detector-change.md)

### Block registration

- [Check a block without waterlogging](../startup/blocks/block-registration/block-traits-dry.md)
- [Check a full opaque block](../startup/blocks/block-registration/block-traits-solid.md)
- [Check collision with fullBlock disabled](../startup/blocks/block-registration/block-traits-full.md)
- [Check cutout block behavior](../startup/blocks/block-registration/block-traits-cutout.md)
- [Check cutout occlusion](../startup/blocks/block-registration/block-traits-occlusion.md)
- [Check for an empty collision shape](../startup/blocks/block-registration/block-traits-empty.md)
- [Check for waterlogging support](../startup/blocks/block-registration/block-traits-water.md)
- [Check occlusion with opaque disabled](../startup/blocks/block-registration/block-traits-opaque.md)
- [Check the wooden door type](../startup/blocks/block-registration/block-traits-wood.md)
- [Check translucent block behavior](../startup/blocks/block-registration/block-traits-translucent.md)
- [Combine two separate outline boxes](../startup/blocks/block-registration/block-traits-join.md)
- [Give a block a half-height collision box](../startup/blocks/block-registration/block-traits-thin.md)
- [Measure a half-height outline](../startup/blocks/block-registration/block-traits-box.md)
- [Read the collision height of a low block](../startup/blocks/block-registration/block-traits-collision.md)
- [Read the default solid block behavior](../startup/blocks/block-registration/block-traits-plain.md)

### Block state properties

- [Change a block state in memory](blocks/block-state-properties/block-state.md)
- [Check skylight propagation](blocks/block-state-properties/guide-light-glass-skylight.md)
- [Check the solid rendering flag](blocks/block-state-properties/guide-light-stone-solid.md)
- [Combine block matches without counting duplicates](blocks/block-state-properties/combine-block-matches.md)
- [Count distinct blocks across matching states](blocks/block-state-properties/count-matching-blocks.md)
- [List the possible states of an oak log](blocks/block-state-properties/list-block-states.md)
- [Read a block’s light emission](blocks/block-state-properties/guide-light-glowstone-emission.md)
- [Read a log axis](blocks/block-state-properties/world-state.md)
- [Read block directions](blocks/block-state-properties/block-facing.md)
- [Read light dampening](blocks/block-state-properties/guide-light-stone-dampening.md)
- [Rotate and mirror a stair state](blocks/block-state-properties/rotate-mirror-stairs.md)
- [Set the axis of a log](blocks/block-state-properties/world-states.md)

### Change recipes

- [Remove a recipe](recipes/change-recipes/remove-recipe.md)
- [Remove a recipe after loading](recipes/change-recipes/remove-a-recipe-after-load.md)
- [Replace a recipe input](recipes/change-recipes/replace-recipe-input.md)
- [Replace a recipe output](recipes/change-recipes/replace-recipe-output.md)

### Colors

- [Compare packed color formats](data/colors/compare-colors.md)
- [Build an RGBA color](data/colors/text-color.md)
- [Format an RGBA value](data/colors/text-rgba.md)
- [Read a color by name](data/colors/text-color-map.md)
- [Read a packed RGB value](data/colors/text-format-get-rgb.md)
- [Read a signed ARGB value](data/colors/text-format-get-argb.md)
- [Read Minecraft text colors](data/colors/text-colors.md)
- [Read the firework color value](data/colors/text-format-firework.md)

### Commands

- [Check for a command exception](utilities/commands/guide-commands-exception.md)
- [Check for parsing errors](utilities/commands/guide-commands-errors.md)
- [Check for the command’s block location](utilities/commands/guide-commands-block.md)
- [Check the command player’s head slot](utilities/commands/guide-commands-equipment.md)
- [Check the command player’s undead flag](utilities/commands/guide-commands-undead.md)
- [Check the command registration environment](utilities/commands/guide-collections-command-single.md)
- [Compare the command entity and player](utilities/commands/guide-commands-entity.md)
- [Count parsed command nodes](utilities/commands/guide-commands-node.md)
- [Count the command player’s active effects](utilities/commands/guide-commands-effects.md)
- [Create a command reply on demand](utilities/commands/guide-commands-lazy.md)
- [Get the argument type helpers](utilities/commands/guide-collections-command-arguments.md)
- [Get the built-in suggestion helpers](utilities/commands/guide-collections-command-suggest.md)
- [Get the command builder class](utilities/commands/guide-collections-command-commands.md)
- [Get the command’s level](utilities/commands/guide-commands-level.md)
- [Get the player running a public command](utilities/commands/guide-commands-player.md)
- [Observe a server command](utilities/commands/observe-a-server-command.md)
- [Read a command literal](utilities/commands/guide-collections-command-literal.md)
- [Read a command name and its input](utilities/commands/guide-commands-input.md)
- [Read a public command’s ID](utilities/commands/guide-commands-id.md)
- [Read the command parser’s input](utilities/commands/guide-commands-parse.md)
- [Read the command parser’s position](utilities/commands/guide-commands-remaining.md)
- [Read the command source’s player name](utilities/commands/guide-commands-source.md)
- [Register a command with an argument](utilities/commands/register-a-command-with-an-argument.md)
- [Register a public command with basicPublicCommand](utilities/commands/add-a-public-command.md)
- [Register a restricted player command with basicCommand](utilities/commands/add-a-player-command.md)
- [Restore a command’s parse results](utilities/commands/guide-commands-reset.md)
- [Run a player command](utilities/commands/player-cmd.md)
- [Run a player command silently](utilities/commands/player-cmd-silent.md)

### Console

- [Check whether debug lines will print](diagnostics/console/util-console-debug-output.md)
- [Check whether the console is muted](diagnostics/console/util-console-muted.md)
- [Filter diagnostic lines before logging](diagnostics/console/filter-diagnostic-lines.md)
- [Read the current script line](diagnostics/console/util-console-line.md)
- [Read the debug flag](diagnostics/console/util-console-debug.md)
- [Read the file logging flag](diagnostics/console/util-console-file.md)
- [Read the logger name](diagnostics/console/util-console-logger.md)

### Creative tabs

- [Find a creative tab](items/creative-tabs/util-tab.md)

### Data components

- [Add fire resistance to a stack](items/data-components/guide-parts-resistance.md)
- [Build a component map](items/data-components/data-component-map.md)
- [Build a component patch](items/data-components/data-component-patch.md)
- [Check component map conversion](items/data-components/data-component-check-map.md)
- [Check component patch conversion](items/data-components/data-component-check-patch.md)
- [Check for a specific modifier](items/data-components/guide-parts-modifier.md)
- [Check for item attribute modifiers](items/data-components/guide-parts-attribute.md)
- [Check the old fire resistance switch](items/data-components/guide-parts-fire-before.md)
- [Compare hoe speed modifiers](items/data-components/guide-parts-speed.md)
- [Count items inside a bundle](items/data-components/guide-parts-bundle.md)
- [Create a stack with the unbreakable component](items/data-components/guide-parts-unbreakable.md)
- [Create a stack without attribute modifiers](items/data-components/guide-parts-modifiers.md)
- [Inspect a visual component patch](items/data-components/data-component-visual.md)
- [Parse a component ID](items/data-components/data-component-read-type.md)
- [Read a bracketed component map](items/data-components/data-component-read-map.md)
- [Read a bracketed component patch](items/data-components/data-component-read-patch.md)
- [Read a component equality predicate](items/data-components/data-component-predicate.md)
- [Read a custom name component](items/data-components/read-item-name-component.md)
- [Read a modifier by its ID](items/data-components/guide-parts-read.md)
- [Read a tool’s base speed modifier](items/data-components/guide-parts-default.md)
- [Read the component value type](items/data-components/data-component-info.md)
- [Reset the components of an item stack](items/data-components/stack-reset-components.md)
- [Resolve a component type](items/data-components/data-component-type.md)
- [Serialize a component map](items/data-components/data-component-map-text.md)
- [Serialize a component patch](items/data-components/data-component-patch-text.md)
- [Set a component by ID](items/data-components/stack-set-component.md)
- [Set a filled map’s color component](items/data-components/guide-parts-map.md)
- [Set a player head’s note block sound](items/data-components/guide-parts-sound.md)
- [Set a repair cost component](items/data-components/guide-parts-cost.md)
- [Set a stack limit at creation](items/data-components/guide-parts-stack.md)
- [Set an item name at creation](items/data-components/guide-parts-name.md)
- [Set count and components together](items/data-components/stack-components.md)
- [Set nutrition on a stack](items/data-components/guide-parts-food.md)
- [Store boolean model data](items/data-components/stack-model-boolean.md)
- [Store color model data](items/data-components/stack-model-color.md)
- [Store entity data in a bucket](items/data-components/guide-parts-bucket.md)
- [Store float model data](items/data-components/stack-model-float.md)
- [Store string model data](items/data-components/stack-model-string.md)
- [Use an empty component map](items/data-components/data-component-empty-map.md)
- [Use an empty component patch](items/data-components/data-component-empty-patch.md)
- [Wrap a damage component](items/data-components/data-component-wrap.md)

### Data generation

- [Generate a loot table](data/data-generation/generate-a-loot-table.md)
- [Generate a recipe from data](data/data-generation/generate-a-recipe-from-data.md)
- [Generate an advancement](data/data-generation/generate-an-advancement.md)
- [Register a configured feature](data/data-generation/register-a-configured-feature.md)

### Data helpers

- [Build a list and a map](data/data-helpers/util-list.md)
- [Clear a counting map](data/data-helpers/util-reset.md)
- [Convert JSON through Java objects and NBT](data/data-helpers/convert-json-java-nbt.md)
- [Count items by name](data/data-helpers/util-count.md)

### Data maps

- [Inspect a data map value](data/data-maps/data-item.md)
- [Inspect data map entries](data/data-maps/data-map.md)
- [Look up a data map by ID](data/data-maps/data-types.md)
- [Read a composting chance](data/data-maps/data-compost.md)
- [Set a biome villager type](data/data-maps/set-a-biome-villager-type.md)
- [Set a copper oxidation target](data/data-maps/set-a-copper-oxidation-target.md)
- [Set a copper waxing target](data/data-maps/set-a-copper-waxing-target.md)
- [Set a dungeon spawner weight](data/data-maps/set-dungeon-spawner-weight.md)
- [Set a parrot imitation](data/data-maps/set-a-parrot-imitation.md)
- [Set a raid hero gift](data/data-maps/set-a-raid-hero-gift.md)
- [Set a vibration frequency](data/data-maps/set-a-vibration-frequency.md)

### Dropped items

- [Clear the pickup delay](entities/dropped-items/entity-drop-instant.md)
- [Disable item pickup](entities/dropped-items/entity-drop-never.md)
- [Drop a diamond hoe relative to a player](entities/dropped-items/level-drop-at.md)
- [Prevent item despawning](entities/dropped-items/entity-drop-keep.md)
- [Read the time until despawn](entities/dropped-items/entity-drop-countdown.md)
- [Set an item entity lifespan](entities/dropped-items/entity-drop-life.md)
- [Set the default pickup delay](entities/dropped-items/entity-drop-delay.md)
- [Set the time until despawn](entities/dropped-items/entity-drop-remaining.md)

### Edit tags

- [Add blocks to a tag](data/edit-tags/add-block-tag-entries.md)
- [Add items to a tag](data/edit-tags/add-item-tag-entries.md)
- [Call removeAll from a tag event](data/edit-tags/guide-collections-clear-event.md)
- [Call removeAll on a tag wrapper](data/edit-tags/guide-collections-clear-wrapper.md)
- [Remove an item from a tag](data/edit-tags/remove-item-tag-entry.md)
- [Remove one entry from a tag](data/edit-tags/guide-collections-clear-remove.md)
- [Replace a tag after adding an entry](data/edit-tags/guide-collections-clear-replace.md)

### Entity effects

- [Add a default effect](entities/entity-effects/entity-effect-simple.md)
- [Check for an active effect](entities/entity-effects/entity-effect-active.md)
- [Check if an effect can apply](entities/entity-effects/entity-effect-applicable.md)
- [Clear active effects](entities/entity-effects/entity-effect-clear.md)
- [Control ambient effects and particles](entities/entity-effects/entity-effect-visible.md)
- [Count active effects](entities/entity-effects/entity-effect-list.md)
- [Read the effect map](entities/entity-effects/entity-effect-map.md)
- [Set an active effect amplifier](entities/entity-effects/entity-effect-amplifier.md)
- [Set an active effect duration](entities/entity-effects/entity-effect-timed.md)

### Entity events

- [Choose a damage event](entities/entity-events/compare-damage.md)
- [Change incoming entity damage](entities/entity-events/change-incoming-entity-damage.md)
- [Check the damage source entities after damage](entities/entity-events/guide-mobevents-afterhurt-attacker.md)
- [Check the damage source entities before damage](entities/entity-events/guide-mobevents-beforehurt-attacker.md)
- [Check the damage source entities during loot drops](entities/entity-events/guide-mobevents-drops-attacker.md)
- [Check the damage source entities on death](entities/entity-events/guide-mobevents-death-attacker.md)
- [Check the recent hit flag for drops](entities/entity-events/guide-mobevents-drops-recent.md)
- [Compare a spawn event’s level with the entity’s level](entities/entity-events/guide-mobevents-checkspawn-level.md)
- [Get the entity drop list](entities/entity-events/guide-mobevents-drops-list.md)
- [Handle an entity death](entities/entity-events/handle-an-entity-death.md)
- [Handle an entity spawn](entities/entity-events/handle-an-entity-spawn.md)
- [Handle entity damage](entities/entity-events/handle-entity-damage.md)
- [Handle entity drops](entities/entity-events/handle-entity-drops.md)
- [Inspect the spawner wrapper](entities/entity-events/guide-mobevents-checkspawn-spawner.md)
- [Read a spawn check’s block](entities/entity-events/guide-mobevents-checkspawn-block.md)
- [Read the damage amount after a hit resolves](entities/entity-events/guide-mobevents-afterhurt-damage.md)
- [Read the damage amount before a hit resolves](entities/entity-events/guide-mobevents-beforehurt-damage.md)
- [Read the damage type after damage](entities/entity-events/guide-mobevents-afterhurt-source.md)
- [Read the damage type before damage](entities/entity-events/guide-mobevents-beforehurt-source.md)
- [Read the damage type during loot drops](entities/entity-events/guide-mobevents-drops-source.md)
- [Read the damage type on death](entities/entity-events/guide-mobevents-death-source.md)
- [Read the entity during a spawn check](entities/entity-events/guide-mobevents-checkspawn-entity.md)
- [Read the entity type after damage](entities/entity-events/guide-mobevents-afterhurt-entity.md)
- [Read the entity type before damage](entities/entity-events/guide-mobevents-beforehurt-entity.md)
- [Read the entity type during loot drops](entities/entity-events/guide-mobevents-drops-entity.md)
- [Read the entity type on death](entities/entity-events/guide-mobevents-death-entity.md)
- [Read the spawner’s world generation flag](entities/entity-events/guide-mobevents-checkspawn-worldgen.md)
- [Read why a chicken spawned](entities/entity-events/guide-mobevents-checkspawn-reason.md)
- [Track a chicken spawn check](entities/entity-events/spawn-check.md)

### Entity helpers

- [Add motion to an entity](entities/entity-helpers/entity-alias-add-vector.md)
- [Change entity motion](entities/entity-helpers/entity-motion.md)
- [Check the undead entity type tag](entities/entity-helpers/entity-undead.md)
- [Clear an entity fire timer](entities/entity-helpers/entity-alias-clear-fire.md)
- [Compare a mob's name and type](entities/entity-helpers/read-custom-mob-name.md)
- [Compare entity teams](entities/entity-helpers/entity-alias-same-team.md)
- [Find an entity after changing dimensions](entities/entity-helpers/cross-dimension-transfer.md)
- [Identify a living entity](entities/entity-helpers/entity-types.md)
- [Inspect an entity team](entities/entity-helpers/entity-team.md)
- [Measure a distance between entities](entities/entity-helpers/entity-alias-distance-to.md)
- [Measure distances from an entity](entities/entity-helpers/entity-distance.md)
- [Measure squared entity distance](entities/entity-helpers/entity-alias-distance-squared.md)
- [Move an entity in its level](entities/entity-helpers/entity-teleport-level.md)
- [Move an unspawned entity](entities/entity-helpers/entity-teleport.md)
- [Read an entity name](entities/entity-helpers/entity-name.md)
- [Read an entity script type](entities/entity-helpers/entity-script-type.md)
- [Read an entity UUID](entities/entity-helpers/entity-alias-uuid.md)
- [Read entity NBT](entities/entity-helpers/entity-nbt.md)
- [Read the causing entity](entities/entity-helpers/entity-alias-source-actual.md)
- [Read the direct entity](entities/entity-helpers/entity-alias-source-direct.md)
- [Read the entity type object](entities/entity-helpers/entity-alias-registry-type.md)
- [Read the horizontal facing](entities/entity-helpers/entity-alias-face.md)
- [Read the NeoForge entity data compound](entities/entity-helpers/entity-alias-forge.md)
- [Replace motion with a vector](entities/entity-helpers/entity-alias-vector.md)
- [Set and read equipment](entities/entity-helpers/entity-gear.md)
- [Set body yaw](entities/entity-helpers/entity-alias-body-yaw.md)
- [Set entity coordinates](entities/entity-helpers/entity-position.md)
- [Set entity pitch](entities/entity-helpers/entity-alias-pitch.md)
- [Set entity rotation](entities/entity-helpers/entity-rotate.md)
- [Set entity yaw](entities/entity-helpers/entity-alias-yaw.md)
- [Set maximum health](entities/entity-helpers/entity-health-limit.md)
- [Snap an entity to a block position](entities/entity-helpers/entity-alias-snap.md)
- [Start a hand swing](entities/entity-helpers/entity-swing.md)
- [Swing the off hand](entities/entity-helpers/entity-offhand-swing.md)
- [Toggle entity glow](entities/entity-helpers/entity-alias-glow.md)

### Entity lists

- [Append entities from another list](entities/entity-lists/guide-collections-group-append.md)
- [Check an empty entity list](entities/entity-lists/check-empty-entity-list.md)
- [Combine entity list predicates](entities/entity-lists/guide-collections-group-overlap.md)
- [Copy an entity list](entities/entity-lists/guide-collections-group-copy.md)
- [Filter a list by entity type](entities/entity-lists/guide-collections-group-type.md)
- [Filter entities by distance](entities/entity-lists/guide-collections-group-distant.md)
- [Filter entities with a predicate](entities/entity-lists/guide-collections-group-include.md)
- [Find entities inside a box](entities/entity-lists/level-nearby.md)
- [Read the first entity in a list](entities/entity-lists/guide-collections-group-first.md)
- [Refresh an entity search after removal](entities/entity-lists/entity-search-refresh.md)
- [Select item entities from a list](entities/entity-lists/guide-collections-group-drop.md)
- [Select players from an entity list](entities/entity-lists/guide-collections-group-players.md)

### Entity spawning

- [Create a chicken at a block](entities/entity-spawning/world-create.md)
- [Create an entity with a spawn reason](entities/entity-spawning/level-create-reason.md)
- [Create entities from the level](entities/entity-spawning/entity-create.md)
- [Spawn a chicken at a chosen position](entities/entity-spawning/level-spawn.md)

### Experience

- [Add experience levels](players/experience/player-levels.md)
- [Add experience points](players/experience/player-experience.md)
- [Change levels after adding points](players/experience/player-xp-mix.md)
- [Read a player\u2019s experience](players/experience/player-xp.md)
- [Set an experience level](players/experience/player-set-level.md)
- [Set experience points](players/experience/player-set-points.md)

### Filter recipes

- [Check whether a recipe produces an item](recipes/filter-recipes/guide-matches-result.md)
- [Check whether a recipe uses an ingredient](recipes/filter-recipes/guide-matches-input.md)
- [Exclude recipes with a filter](recipes/filter-recipes/exclude-recipe-matches.md)
- [Filter a recipe by input and output](recipes/filter-recipes/guide-matches-input-sand.md)
- [Filter recipe IDs by pattern](recipes/filter-recipes/filter-recipe-ids-by-pattern.md)
- [Filter recipes by input](recipes/filter-recipes/filter-recipes-by-input.md)
- [Filter recipes by output](recipes/filter-recipes/filter-recipes-by-output.md)
- [Filter recipes by type](recipes/filter-recipes/filter-recipes-by-type.md)
- [Match any of several recipe filters](recipes/filter-recipes/match-any-recipe-filter.md)

### Find recipes and helpers

- [Check whether a recipe exists](recipes/find-recipes-and-helpers/contains-recipe.md)
- [Count a filtered recipe stream](recipes/find-recipes-and-helpers/recipe-stream.md)
- [Count recipes that match a filter](recipes/find-recipes-and-helpers/count-recipes.md)
- [Find crafting ingredients by tag](recipes/find-recipes-and-helpers/find-crafting-input-tag.md)
- [Find items in a crafting input](recipes/find-recipes-and-helpers/search-crafting-input.md)
- [Find matching recipe IDs](recipes/find-recipes-and-helpers/find-recipe-ids.md)
- [Find matching recipe objects](recipes/find-recipes-and-helpers/find-recipes.md)
- [Look up a recipe helper](recipes/find-recipes-and-helpers/look-up-recipe-helper.md)
- [Run a callback for matching recipes](recipes/find-recipes-and-helpers/for-each-recipe.md)
- [Use a namespaced recipe helper](recipes/find-recipes-and-helpers/use-namespaced-recipe-helper.md)

### Fluid stacks

- [Check the minimum fluid quantity](fluids/fluid-stacks/fluid-format-short.md)
- [Compare fluid stacks](fluids/fluid-stacks/compare-fluid-stacks.md)
- [Copy a fluid stack](fluids/fluid-stacks/fluid-copy.md)
- [Copy a fluid stack with a different amount](fluids/fluid-stacks/fluid-copy-amount.md)
- [Detect an unknown fluid ID](fluids/fluid-stacks/fluid-format-missing.md)
- [Filter fluids by namespace or name](fluids/fluid-stacks/fluid-pattern.md)
- [Inspect fluid registry keys](fluids/fluid-stacks/fluid-registry.md)
- [Look up a fluid type](fluids/fluid-stacks/fluid-types.md)
- [Match fluid components](fluids/fluid-stacks/fluid-filter.md)
- [Match fluid components exactly](fluids/fluid-stacks/fluid-component-match.md)
- [Measure water and lava stacks](fluids/fluid-stacks/fluid-amounts.md)
- [Name a fluid stack](fluids/fluid-stacks/fluid-data.md)
- [Parse a fluid amount](fluids/fluid-stacks/fluid-format-sized.md)
- [Parse a water ingredient](fluids/fluid-stacks/fluid-format-string.md)
- [Read a fluid amount from text](fluids/fluid-stacks/fluid-parse-units.md)
- [Read a fluid holder](fluids/fluid-stacks/fluid-holder.md)
- [Read a fluid ingredient from a string reader](fluids/fluid-stacks/fluid-format-read.md)
- [Read a parsed fluid amount](fluids/fluid-stacks/fluid-format-decode.md)
- [Read one fluid from a longer string](fluids/fluid-stacks/fluid-read-token.md)
- [Require a minimum amount of water](fluids/fluid-stacks/fluid-threshold.md)
- [Save and restore fluid data with NBT](fluids/fluid-stacks/fluid-codec.md)
- [Set a fluid ingredient amount](fluids/fluid-stacks/fluid-sized.md)
- [Test a fluid ingredient](fluids/fluid-stacks/fluid-test.md)
- [Test parsed water against lava](fluids/fluid-stacks/fluid-format-water-test.md)
- [Use fractions of a bucket](fluids/fluid-stacks/fluid-fractions.md)

### Food and drink

- [Apple leaves nothing behind](items/food-and-drink/entity-consume-apple.md)
- [Beetroot soup leaves a bowl](items/food-and-drink/entity-consume-beetroot-soup.md)
- [Check an apple\u2019s stack and effect count](items/food-and-drink/entity-consume-default.md)
- [Check for a missing food component](items/food-and-drink/entity-consume-nonfood.md)
- [Count effects after a golden apple](items/food-and-drink/entity-consume-boost.md)
- [Dried kelp leaves nothing behind](items/food-and-drink/entity-consume-dried-kelp.md)
- [Golden apple leaves nothing behind](items/food-and-drink/entity-consume-golden-apple.md)
- [Honey bottle leaves a glass bottle](items/food-and-drink/entity-consume-honey-bottle.md)
- [Honey clears an active poison effect](items/food-and-drink/entity-consume-sick.md)
- [Honey leaves an active speed effect](items/food-and-drink/entity-consume-keep.md)
- [Milk bucket leaves an empty bucket](items/food-and-drink/entity-consume-milk-bucket.md)
- [Milk clears an active speed effect](items/food-and-drink/entity-consume-clean.md)
- [Mushroom stew leaves a bowl](items/food-and-drink/entity-consume-mushroom-stew.md)
- [Rabbit stew leaves a bowl](items/food-and-drink/entity-consume-rabbit-stew.md)
- [Read an apple\u2019s nutrition](items/food-and-drink/entity-consume-nutrition.md)
- [Read an apple\u2019s saturation](items/food-and-drink/entity-consume-saturation.md)
- [Read the always-edible flag on a golden apple](items/food-and-drink/entity-consume-goldfull.md)
- [Read the always-edible flag on an apple](items/food-and-drink/entity-consume-plainfull.md)
- [Read the apple use animation](items/food-and-drink/entity-consume-ordinary.md)
- [Read the duration of an absent effect](items/food-and-drink/entity-consume-empty.md)
- [Read the honey bottle use animation](items/food-and-drink/entity-consume-bottle.md)
- [Read the use duration of a honey bottle](items/food-and-drink/entity-consume-honey.md)
- [Read the use duration of an apple](items/food-and-drink/entity-consume-duration.md)
- [Read the use duration of dried kelp](items/food-and-drink/entity-consume-fast.md)
- [Suspicious stew leaves a bowl](items/food-and-drink/entity-consume-suspicious-stew.md)
- [Three apples leave two after one use](items/food-and-drink/entity-consume-stack.md)
- [Three honey bottles leave two after one use](items/food-and-drink/entity-consume-honey-stack.md)

### Food builders

- [Check whether an apple has a container](items/food-builders/food-traits-empty.md)
- [Count chorus fruit status effect groups](items/food-builders/food-traits-chorus.md)
- [Count configured food effect groups](items/food-builders/food-traits-speed.md)
- [Count effects after removing Speed](items/food-builders/food-traits-remove.md)
- [Count effects inside a golden apple group](items/food-builders/food-traits-count.md)
- [Count golden apple effect groups](items/food-builders/food-traits-gold.md)
- [Identify the effect left after removal](items/food-builders/food-traits-remaining.md)
- [Override a fast eating time](items/food-builders/food-traits-reset.md)
- [Read a configured eating time](items/food-builders/food-read-seconds.md)
- [Read a food effect\u2019s amplifier](items/food-builders/food-traits-amplifier.md)
- [Read a food effect\u2019s duration](items/food-builders/food-traits-duration.md)
- [Read a food effect\u2019s probability](items/food-builders/food-traits-probability.md)
- [Read an apple\u2019s eating time](items/food-builders/food-read-apple.md)
- [Read the configured food container](items/food-builders/food-read-bowl.md)
- [Read the container for honey](items/food-builders/food-traits-honey.md)
- [Read the container for milk](items/food-builders/food-traits-milk.md)
- [Read the container for mushroom stew](items/food-builders/food-traits-stew.md)
- [Read the eating time for dried kelp](items/food-builders/food-traits-kelp.md)
- [Read the fast eating time](items/food-builders/food-read-fast.md)
- [Read the poisonous potato effect chance](items/food-builders/food-traits-potato.md)

### Fuel and composting

- [Remove a compostable item](items/fuel-and-composting/remove-a-compostable-item.md)
- [Remove a furnace fuel](items/fuel-and-composting/remove-a-furnace-fuel.md)
- [Set a compostable item](items/fuel-and-composting/set-a-compostable-item.md)
- [Set a furnace fuel](items/fuel-and-composting/set-a-furnace-fuel.md)

### Health and hunger

- [Add exhaustion](players/health-and-hunger/player-exhaustion.md)
- [Add food and saturation](players/health-and-hunger/player-meal.md)
- [Read a player\u2019s food level](players/health-and-hunger/player-food.md)
- [Restore a player\u2019s health](players/health-and-hunger/player-heal.md)

### Identifiers

- [Apply the KubeJS namespace](data/identifiers/util-id-kube.md)
- [Build a resource path](data/identifiers/util-id-resource.md)
- [Check an identifier type](data/identifiers/util-id-key.md)
- [Choose a default namespace with a flag](data/identifiers/util-id-default-flag.md)
- [Create a KubeJS identifier](data/identifiers/util-id-kjs.md)
- [Create a Minecraft identifier](data/identifiers/util-id-mc.md)
- [Encode an identifier for a URL](data/identifiers/util-id-url.md)
- [Expand an unqualified identifier](data/identifiers/util-id-default.md)
- [Read an identifier from a string reader](data/identifiers/util-id-reader.md)
- [Read an identifier namespace](data/identifiers/util-id-namespace.md)
- [Read an identifier path](data/identifiers/util-id-path.md)
- [Read and format a UUID](data/identifiers/util-uuid.md)
- [Shorten a KubeJS identifier](data/identifiers/util-id-short.md)
- [Shorten a Minecraft identifier](data/identifiers/util-id-reduce.md)
- [Validate an identifier](data/identifiers/util-id-valid.md)

### Ingredients

- [Accept either ingredient](recipes/ingredients/ingredient-or.md)
- [Change an ingredient count](recipes/ingredients/ingredient-count.md)
- [Check matching support for a stick](recipes/ingredients/ingredient-format-simple.md)
- [Check matching support for a stick or diamond](recipes/ingredients/ingredient-format-union.md)
- [Check matching support for oak in the planks tag](recipes/ingredients/ingredient-format-intersect.md)
- [Check matching support for planks except oak](recipes/ingredients/ingredient-format-except.md)
- [Check matching support for the planks tag](recipes/ingredients/ingredient-format-tag.md)
- [Check possible ingredient values](recipes/ingredients/ingredient-like.md)
- [Check the ingredient type for a stick](recipes/ingredients/ingredient-format-simple-custom.md)
- [Check the ingredient type for a stick or diamond](recipes/ingredients/ingredient-format-union-custom.md)
- [Check the ingredient type for oak in the planks tag](recipes/ingredients/ingredient-format-intersect-custom.md)
- [Check the ingredient type for planks except oak](recipes/ingredients/ingredient-format-except-custom.md)
- [Check the ingredient type for the planks tag](recipes/ingredients/ingredient-format-tag-custom.md)
- [Compare component filters](recipes/ingredients/ingredient-strict.md)
- [Exclude an item from a tag](recipes/ingredients/ingredient-except.md)
- [Get an ingredient tag](recipes/ingredients/ingredient-instance-tag.md)
- [Get the first matching stack](recipes/ingredients/ingredient-instance-first.md)
- [Get the tag key of an ingredient](recipes/ingredients/ingredient-key.md)
- [Intersect two ingredients](recipes/ingredients/ingredient-and.md)
- [List matching items from two tool tags](recipes/ingredients/combine-tool-tags.md)
- [Match item components](recipes/ingredients/ingredient-data.md)
- [Parse an ingredient from a reader](recipes/ingredients/ingredient-read.md)
- [Parse an ingredient string](recipes/ingredients/ingredient-parse.md)
- [Read a single ingredient from JSON](recipes/ingredients/ingredient-json.md)
- [Read ingredient display stacks](recipes/ingredients/ingredient-stacks.md)
- [Require planks from a tag](recipes/ingredients/ingredient-sized-tag.md)
- [Serialize an ingredient with NBT operations](recipes/ingredients/ingredient-json-string.md)
- [Test stack sizes](recipes/ingredients/ingredient-sugar.md)
- [Write lava as flat ingredient JSON](recipes/ingredients/ingredient-format-lava-flat.md)
- [Write lava as nested ingredient JSON](recipes/ingredients/ingredient-format-lava-nested.md)
- [Write water as flat ingredient JSON](recipes/ingredients/ingredient-format-water-flat.md)
- [Write water as nested ingredient JSON](recipes/ingredients/ingredient-format-water-nested.md)

### Inventories

- [Capture and restore inventory contents](players/inventories/player-snapshot.md)
- [Check both hands for an item](players/inventories/player-held.md)
- [Check for a missing item](players/inventories/inventory-local-find-missing.md)
- [Check if an inventory is mutable](players/inventories/inventory-local-mutable.md)
- [Check stored inventory snapshots](players/inventories/server-snapshots.md)
- [Check whether a slot accepts a stack](players/inventories/inventory-local-validate.md)
- [Check whether a slot accepts or releases items](players/inventories/check-slot-permissions.md)
- [Clear all slots](players/inventories/inventory-local-clear-all.md)
- [Clear matching stacks](players/inventories/inventory-local-clear-match.md)
- [Count a single item type](players/inventories/inventory-local-count-items.md)
- [Count all items in a container](players/inventories/inventory-local-count-all.md)
- [Count items and occupied slots](players/inventories/inventory-count.md)
- [Count occupied slots](players/inventories/inventory-local-occupied.md)
- [Count slots containing an item](players/inventories/inventory-local-occupied-match.md)
- [Equip an item in each hand](players/inventories/player-hands.md)
- [Find a matching item slot](players/inventories/inventory-local-find-match.md)
- [Find the container behind a barrel](players/inventories/inventory-container.md)
- [Find the first occupied slot](players/inventories/inventory-local-find-first.md)
- [Give a diamond hoe](players/inventories/player-give.md)
- [Give an item in hand](players/inventories/player-give-hand.md)
- [Insert without choosing a slot](players/inventories/inventory-local-insert-any.md)
- [Inspect barrel slots](players/inventories/inventory-check.md)
- [Inspect the inventory change listener](players/inventories/player-listener.md)
- [Mark the inventory changed](players/inventories/player-update.md)
- [Preview a slot insertion](players/inventories/inventory-local-simulate-insert.md)
- [Preview an extraction](players/inventories/inventory-local-simulate-extract.md)
- [Read and restore the cursor stack](players/inventories/player-cursor.md)
- [Read player inventory sizes](players/inventories/player-inventory.md)
- [Read the container contents](players/inventories/inventory-local-contents.md)
- [Read the inventory dimensions](players/inventories/inventory-local-dimensions.md)
- [Read the open inventory](players/inventories/player-grid.md)
- [Read the slot limit](players/inventories/inventory-local-limit.md)
- [Select a hotbar slot](players/inventories/player-slot.md)
- [Set entity equipment](players/inventories/player-equipment.md)
- [Simulate inserting a stack](players/inventories/inventory-insert.md)
- [Simulate removing an item](players/inventories/inventory-extract.md)

### Item events

- [Cancel an item toss](items/item-events/cancel-an-item-toss.md)
- [Deny an item pickup](items/item-events/deny-an-item-pickup.md)
- [Detect a first left click](items/item-events/first-left.md)
- [Detect a first right click](items/item-events/first-right.md)
- [Handle a crafted item](items/item-events/handle-a-crafted-item.md)
- [Handle a destroyed item](items/item-events/handle-a-destroyed-item.md)
- [Handle a smelted item](items/item-events/handle-a-smelted-item.md)
- [Handle an item interaction with an entity](items/item-events/handle-an-item-entity-interaction.md)
- [Handle an item pickup](items/item-events/handle-an-item-pickup.md)
- [Handle an item right click](items/item-events/handle-an-item-right-click.md)
- [Track eating an apple](items/item-events/eat-apple.md)

### Item stacks

- [Add item lore](items/item-stacks/stack-lore.md)
- [Check an enchantment level](items/item-stacks/stack-enchant.md)
- [Check an unknown item name](items/item-stacks/stack-lookup.md)
- [Check possible item stack values](items/item-stacks/stack-like.md)
- [Check two lore arrays](items/item-stacks/stack-arrays.md)
- [Check whether an item exists](items/item-stacks/stack-exists.md)
- [Choose the string overload for an item lookup](items/item-stacks/stack-find-string.md)
- [Color a line of lore](items/item-stacks/stack-styled-lore.md)
- [Compare an item stack with an ID or another stack](items/item-stacks/stack-compare-values.md)
- [Convert a stack to an ingredient](items/item-stacks/stack-ingredient.md)
- [Copy a stack with a new count](items/item-stacks/stack-count.md)
- [Copy enchantments](items/item-stacks/stack-copy.md)
- [Count item types](items/item-stacks/stack-types.md)
- [Create a sized ingredient](items/item-stacks/stack-sized.md)
- [Create a stack of two items](items/item-stacks/stack-amount.md)
- [Dye a leather chestplate](items/item-stacks/stack-dye.md)
- [Find the highest populated item tint layer](items/item-stacks/inspect-tint-layers.md)
- [Hide an item tooltip](items/item-stacks/stack-hide-tooltip.md)
- [Hide attribute modifiers in tooltip data](items/item-stacks/stack-hide-additional.md)
- [Hide the dye color in tooltip data](items/item-stacks/stack-dye-tooltip.md)
- [Inspect default harvest speed](items/item-stacks/stack-speed.md)
- [Look up a block item](items/item-stacks/stack-block.md)
- [Look up an item by name](items/item-stacks/stack-find.md)
- [Name an item stack](items/item-stacks/stack-name.md)
- [Override the enchantment glint](items/item-stacks/stack-glint.md)
- [Parse a stack string](items/item-stacks/stack-item-parser.md)
- [Parse an item stack from JSON](items/item-stacks/stack-item-json.md)
- [Read a stack with a string reader](items/item-stacks/stack-item-reader.md)
- [Read an ingredient and tag key](items/item-stacks/stack-first.md)
- [Read an item ID](items/item-stacks/stack-identity.md)
- [Rebuild a diamond hoe with a stack codec](items/item-stacks/round-trip-stack-codec.md)
- [Resolve a NeoForge item ability](items/item-stacks/stack-ability.md)
- [Set a chest loot seed](items/item-stacks/stack-loot-seed.md)
- [Set a chest loot table](items/item-stacks/stack-loot-table.md)
- [Set a custom name](items/item-stacks/stack-custom-name.md)
- [Set a shield base color](items/item-stacks/stack-base-color.md)
- [Set entity data on a spawn egg](items/item-stacks/stack-entity-data.md)
- [Set firework flight duration](items/item-stacks/stack-rocket.md)
- [Set item damage](items/item-stacks/stack-damage.md)
- [Set item lore](items/item-stacks/stack-set-lore.md)
- [Set item rarity](items/item-stacks/stack-rarity.md)
- [Store a container lock](items/item-stacks/stack-lock.md)
- [Store a swiftness potion](items/item-stacks/stack-potion.md)
- [Store block state properties](items/item-stacks/stack-state.md)
- [Store custom data](items/item-stacks/stack-custom-data.md)

### JSON helpers

- [Build JSON values](data/json-helpers/json-build.md)
- [Compare JSON hashes](data/json-helpers/json-hash.md)
- [Copy a JSON object](data/json-helpers/json-copy.md)
- [Read a JSON number](data/json-helpers/json-number.md)
- [Read JSON text](data/json-helpers/json-parse.md)
- [Write and read a temporary JSON file](data/json-helpers/temporary-json-file.md)

### Jukebox songs

- [Check jukebox duration and comparator limits](data/jukebox-songs/validate-song-data.md)
- [Choose a jukebox sound](data/jukebox-songs/reg-song-sound.md)
- [Set a jukebox comparator signal](data/jukebox-songs/reg-song-signal.md)
- [Set a jukebox song description](data/jukebox-songs/reg-song-description.md)
- [Set a jukebox song length](data/jukebox-songs/reg-song-duration.md)

### Level and server events

- [Check the loaded level’s registry stream](world/level-and-server-events/guide-access-level-count.md)
- [Confirm the loaded level is the Overworld](world/level-and-server-events/guide-access-level-dimension.md)
- [Get registry access from a level event](world/level-and-server-events/guide-access-level-registries.md)
- [Get the server from a level event](world/level-and-server-events/guide-access-level-server.md)
- [Read the loaded level](world/level-and-server-events/guide-access-level-level.md)
- [Record an event after an explosion](world/level-and-server-events/after-explosion.md)
- [Record an event before an explosion](world/level-and-server-events/before-explosion.md)
- [Run a script on a level tick](world/level-and-server-events/on-level-tick.md)
- [Run a script when a level loads](world/level-and-server-events/on-level-load.md)
- [Run a script when a level saves](world/level-and-server-events/on-level-save.md)
- [Run a script when a level unloads](world/level-and-server-events/on-level-unload.md)
- [Run a script when the server unloads](world/level-and-server-events/on-server-unload.md)

### Level helpers

- [Check which clock setTime changes](world/level-helpers/level-time-check.md)
- [List players in the current level](world/level-helpers/level-players.md)
- [Read game rules by ID](world/level-helpers/read-level-game-rules.md)
- [Read level game time](world/level-helpers/level-game-counter.md)
- [Read the level script side](world/level-helpers/level-runtime-side.md)

### Math and positions

- [Approach a target angle](entities/math-and-positions/math-turn.md)
- [Bound a range of blocks](entities/math-and-positions/math-blockbox.md)
- [Convert degrees and radians](entities/math-and-positions/math-angle.md)
- [Create a bounding box](entities/math-and-positions/math-box.md)
- [Create identity matrices](entities/math-and-positions/math-matrix.md)
- [Create position vectors](entities/math-and-positions/math-vectors.md)
- [Interpolate between values](entities/math-and-positions/math-lerp.md)
- [Limit and round numbers](entities/math-and-positions/math-limit.md)
- [Locate the center of a block](entities/math-and-positions/world-center.md)
- [Offset a block position](entities/math-and-positions/world-offset.md)
- [Read direction yaw](entities/math-and-positions/math-direction-yaw.md)
- [Read the pitch of a direction](entities/math-and-positions/math-direction-pitch.md)
- [Read the step vector of a direction](entities/math-and-positions/math-direction-steps.md)
- [Read two direction indices](entities/math-and-positions/math-direction-index.md)
- [Round a position to a block](entities/math-and-positions/math-block.md)

### Mod information

- [Check the loaded mod map](diagnostics/mod-information/util-mod-list.md)
- [Look up mod information](diagnostics/mod-information/util-mod-info.md)
- [Read a mod identifier](diagnostics/mod-information/util-mod-id.md)
- [Read a mod name](diagnostics/mod-information/util-mod-name.md)
- [Read a mod version](diagnostics/mod-information/util-mod-version.md)

### Modifiers

- [Change recipe ingredients and results](recipes/modifiers/change-recipe-ingredients.md)
- [Consume a crafting ingredient](recipes/modifiers/consume-a-crafting-ingredient.md)
- [Customize a crafting remainder](recipes/modifiers/customize-a-crafting-remainder.md)
- [Damage a crafting ingredient](recipes/modifiers/damage-a-crafting-ingredient.md)
- [Disable recipe mirroring](recipes/modifiers/disable-recipe-mirroring.md)
- [Group recipes](recipes/modifiers/group-recipes.md)
- [Hide recipe notifications](recipes/modifiers/hide-recipe-notifications.md)
- [Keep a crafting ingredient](recipes/modifiers/keep-a-crafting-ingredient.md)
- [Merge recipe JSON](recipes/modifiers/merge-recipe-json.md)
- [Modify a crafting result](recipes/modifiers/modify-a-crafting-result.md)
- [Recipe modifiers by type](recipes/modifiers/recipe-modifier-guide.md)
- [Return an item from crafting](recipes/modifiers/return-an-item-from-crafting.md)
- [Set a recipe category](recipes/modifiers/set-a-recipe-category.md)
- [Set a recipe field](recipes/modifiers/set-a-recipe-field.md)
- [Set a recipe ID](recipes/modifiers/set-a-recipe-id.md)
- [Set cooking experience](recipes/modifiers/set-cooking-experience.md)
- [Set cooking time](recipes/modifiers/set-cooking-time.md)

### NBT

- [Build a compound tag](data/nbt/nbt-compound.md)
- [Build a list tag](data/nbt/nbt-list.md)
- [Convert a tag to a value](data/nbt/nbt-convert.md)
- [Create decimal tags](data/nbt/nbt-decimals.md)
- [Create integer tags](data/nbt/nbt-integers.md)
- [Quote strings for text NBT](data/nbt/guide-quotes-id.md)

### NeoForge events

- [Listen to a NeoForge event](utilities/neoforge-events/listen-to-a-neoforge-event.md)

### Network messages

- [Receive client data](utilities/network-messages/receive-player-data.md)

### Notifications

- [Build a text notification](players/notifications/text-notice-message.md)
- [Build a titled notification](players/notifications/text-notice-title.md)
- [Check notification text shadow](players/notifications/text-notice-shadow.md)
- [Check the default notification icon](players/notifications/text-notice-icon.md)
- [Read optional notification colors](players/notifications/text-notice-colors.md)
- [Read the default notification duration](players/notifications/text-notice-duration.md)
- [Send a chat message](players/notifications/player-tell.md)
- [Send a notification object](players/notifications/player-toast-data.md)
- [Send a player notification](players/notifications/player-toast.md)
- [Send a status message](players/notifications/player-message.md)

### Painting variants

- [Check painting size limits](data/painting-variants/validate-painting-size.md)
- [Reuse a vanilla painting asset](data/painting-variants/reg-painting-asset.md)
- [Set a painting author](data/painting-variants/reg-painting-author.md)
- [Set a painting title](data/painting-variants/reg-painting-title.md)
- [Set painting dimensions](data/painting-variants/reg-painting-size.md)

### Persistent data

- [Check persistent data after a restart](data/persistent-data/server-restart-data.md)
- [Read persistent entity data](data/persistent-data/entity-persistent.md)

### Platform

- [Check for data generation](utilities/platform/util-data-generation.md)
- [Check the active mod loader](utilities/platform/util-loader.md)
- [Check the development environment](utilities/platform/util-development.md)
- [Check the physical client environment](utilities/platform/util-client.md)
- [Read the current thread name](utilities/platform/util-thread.md)
- [Read the loader name](utilities/platform/util-platform.md)
- [Read the pack mode](utilities/platform/util-pack-mode.md)

### Player events

- [Change a chat component](players/player-events/chat.md)
- [Decorate a chat component](players/player-events/decorate-chat.md)
- [Inspect a player clone](players/player-events/clone.md)
- [Inspect a player respawn](players/player-events/respawn.md)
- [Log a player advancement](players/player-events/advancement.md)
- [Log a player joining](players/player-events/login.md)
- [Log a player leaving](players/player-events/logout.md)
- [Read stage membership in stageAdded](players/player-events/stage-added.md)
- [Read stage membership in stageRemoved](players/player-events/stage-removed.md)
- [Run every 100 player ticks](players/player-events/player-tick.md)
- [Track a chest closing](players/player-events/chest-close.md)
- [Track a chest opening](players/player-events/chest-open.md)
- [Track a feather entering a slot](players/player-events/inventory-slot.md)
- [Track a menu closing](players/player-events/inventory-close.md)
- [Track a menu opening](players/player-events/inventory-open.md)

### Player heads

- [Create a head from a skin hash](items/player-heads/stack-head-hash.md)
- [Create a named player head](items/player-heads/stack-head.md)
- [Set a Base64 head profile](items/player-heads/stack-head-base64.md)
- [Set a player head texture URL](items/player-heads/stack-head-url.md)

### Player helpers

- [Apply an item cooldown](players/player-helpers/player-cooldown.md)
- [Apply held item wear](players/player-helpers/player-wear-held.md)
- [Apply helmet wear](players/player-helpers/player-wear-equip.md)
- [Boost gliding movement](players/player-helpers/player-flight.md)
- [Check a grounded elytra boost](players/player-helpers/player-glide.md)
- [Check line of sight](players/player-helpers/player-sight.md)
- [Check player type](players/player-helpers/player-type.md)
- [Check the local-player flag](players/player-helpers/player-self.md)
- [Check the player spawn helper](players/player-helpers/player-spawn-check.md)
- [Find a player by name in the current dimension](players/player-helpers/lookup-normalized-name.md)
- [Look for nearby players](players/player-helpers/world-players.md)
- [Read a player profile](players/player-helpers/player-profile.md)
- [Read player movement speed](players/player-helpers/player-speed-read.md)
- [Read player stages](players/player-helpers/player-stage.md)
- [Search for a chicken in the player\u2019s line of sight](players/player-helpers/player-menu-ray.md)
- [Set a respawn location](players/player-helpers/player-spawn.md)
- [Temporarily switch a Survival player to Creative](players/player-helpers/player-mode.md)
- [Trace a player\u2019s view](players/player-helpers/player-ray.md)

### Player menus

- [Add a button to a menu](players/player-menus/player-menu-button.md)
- [Change the row count of a chest menu](players/player-menus/player-menu-change-rows.md)
- [Choose a chest menu slot by position](players/player-menus/player-menu-lookup.md)
- [Close a server menu](players/player-menus/player-menu-dismiss.md)
- [Configure a chest menu slot](players/player-menus/player-menu-slot.md)
- [Count inventory clicks in a chest menu](players/player-menus/player-menu-inventory-clicks.md)
- [Fill three adjacent chest menu slots](players/player-menus/player-menu-slots.md)
- [Handle a double click in a chest menu](players/player-menus/player-menu-double-clicked.md)
- [Handle a hotbar swap in a chest menu](players/player-menus/player-menu-swapped.md)
- [Handle a left click in a chest menu](players/player-menus/player-menu-left-clicked.md)
- [Handle a middle click in a chest menu](players/player-menus/player-menu-middle-clicked.md)
- [Handle a right click in a chest menu](players/player-menus/player-menu-right-clicked.md)
- [Handle a shift-left click in a chest menu](players/player-menus/player-menu-shift-left-clicked.md)
- [Handle a shift-right click in a chest menu](players/player-menus/player-menu-shift-right-clicked.md)
- [Handle the drop key in a chest menu](players/player-menus/player-menu-thrown.md)
- [Open a chest menu by right-clicking a block](players/player-menus/player-chest.md)
- [Open a nine-slot chest menu on login](players/player-menus/chest-screen-delivery.md)
- [Open a two-row inventory](players/player-menus/player-menu-rows.md)
- [Open an inventory menu](players/player-menus/player-menu-inventory.md)
- [Read the current menu](players/player-menus/player-menu.md)
- [Read the position of a clicked menu slot](players/player-menus/player-menu-click-position.md)
- [Refresh a chest menu or open a new page](players/player-menus/player-menu-refresh.md)
- [Set inventory menu dimensions](players/player-menus/player-menu-size.md)

### Player permissions

- [Check operator status](players/player-permissions/player-operator.md)
- [Check permission levels](players/player-permissions/player-permission.md)
- [Read a player's permission thresholds](players/player-permissions/permission-thresholds.md)

### Player statistics

- [Add to a player statistic](players/player-statistics/player-stat-add.md)
- [Check the jump statistic](players/player-statistics/stat-jump.md)
- [Read block and entity statistics](players/player-statistics/stat-blocks.md)
- [Read item use statistics](players/player-statistics/stat-items.md)
- [Read player activity totals](players/player-statistics/stat-mobs.md)
- [Read player damage statistics](players/player-statistics/stat-damage.md)
- [Read player movement statistics](players/player-statistics/player-stats.md)
- [Read player time counters](players/player-statistics/stat-timers.md)
- [Read the jump statistic](players/player-statistics/util-stat.md)
- [Read the server statistics counter](players/player-statistics/player-counter-read.md)

### Recipe components

- [Choose a recipe component](recipes/recipe-components/compare-components.md)
- [Allow a list or one value](recipes/recipe-components/recipe-part-single.md)
- [Allow conditional lists and single values](recipes/recipe-components/recipe-part-either-list.md)
- [Build a bounded double component](recipes/recipe-components/recipe-part-double.md)
- [Build a bounded float component](recipes/recipe-components/recipe-part-float.md)
- [Build a bounded int component](recipes/recipe-components/recipe-part-int.md)
- [Build a bounded long component](recipes/recipe-components/recipe-part-long.md)
- [Build a conditional list](recipes/recipe-components/recipe-part-conditional.md)
- [Build a list component](recipes/recipe-components/recipe-part-list.md)
- [Build a map component](recipes/recipe-components/recipe-part-map.md)
- [Build a pattern key component](recipes/recipe-components/recipe-part-pattern.md)
- [Check an empty ingredient list](recipes/recipe-components/recipe-part-empty.md)
- [Check the ignored flag](recipes/recipe-components/recipe-part-ignored.md)
- [Combine two component types](recipes/recipe-components/recipe-part-union.md)
- [Compare object component constructors](recipes/recipe-components/compare-object-builders.md)
- [Enable a list condition](recipes/recipe-components/recipe-part-conditional-flag.md)
- [Enable a single value on a list](recipes/recipe-components/recipe-part-self.md)
- [Inspect the empty-list rule](recipes/recipe-components/recipe-part-allow-empty.md)
- [Read a list element type](recipes/recipe-components/recipe-part-list-type.md)
- [Read an ingredient component type](recipes/recipe-components/recipe-part-type.md)
- [Reuse a component codec](recipes/recipe-components/recipe-part-codec.md)

### Recipe helpers

- [Check a recipe namespace](recipes/recipe-helpers/recipe-namespace.md)
- [Check for an empty recipe group](recipes/recipe-helpers/guide-matches-group.md)
- [Check special recipe flags by serializer](recipes/recipe-helpers/inspect-special-flags.md)
- [Check the original smelting result](recipes/recipe-helpers/recipe-original-glass.md)
- [Check whether a recipe changed](recipes/recipe-helpers/recipe-changed.md)
- [Compare recipe type functions](recipes/recipe-helpers/recipe-function.md)
- [Count recipe input fields](recipes/recipe-helpers/guide-matches-inputs.md)
- [Count recipe output fields](recipes/recipe-helpers/guide-matches-outputs.md)
- [Describe a recipe conversion](recipes/recipe-helpers/recipe-summary.md)
- [Get the recipe from its match context](recipes/recipe-helpers/guide-matches-record.md)
- [Get the recipe path](recipes/recipe-helpers/recipe-path.md)
- [Inspect input component values](recipes/recipe-helpers/recipe-inputs.md)
- [Inspect output component values](recipes/recipe-helpers/recipe-outputs.md)
- [List recipe output fields](recipes/recipe-helpers/recipe-output-names.md)
- [Look up the recipe serializer](recipes/recipe-helpers/recipe-serializer.md)
- [Read a recipe match context’s registry operations](recipes/recipe-helpers/guide-matches-ops.md)
- [Read a recipe value with a schema key](recipes/recipe-helpers/guide-matches-key.md)
- [Read a recipe’s cooking time in ticks](recipes/recipe-helpers/guide-matches-time.md)
- [Read a recipe’s type ID](recipes/recipe-helpers/guide-matches-type.md)
- [Read an existing recipe ID](recipes/recipe-helpers/recipe-ensure-id.md)
- [Read original ingredients](recipes/recipe-helpers/recipe-original-ingredients.md)
- [Read the original cooking time](recipes/recipe-helpers/recipe-original.md)
- [Read the original recipe JSON](recipes/recipe-helpers/recipe-original-json.md)
- [Read the original result](recipes/recipe-helpers/recipe-original-result.md)
- [Read the recipe group](recipes/recipe-helpers/recipe-get-group.md)
- [Read the recipe serializer key](recipes/recipe-helpers/recipe-type-key.md)

### Recipe registration

- [Override a special recipe flag](recipes/recipe-registration/override-a-special-recipe-flag.md)
- [Register a recipe mapping](recipes/recipe-registration/register-a-recipe-mapping.md)

### Recipe schemas

- [Add a local schema setter](recipes/recipe-schemas/recipe-shape-op.md)
- [Add a recipe constructor](recipes/recipe-schemas/recipe-shape-constructor.md)
- [Build a two-field schema](recipes/recipe-schemas/recipe-shape-two.md)
- [Calculate the schema ID of a recipe](recipes/recipe-schemas/recipe-shape-build-id.md)
- [Check for a missing schema field](recipes/recipe-schemas/recipe-schema-optional.md)
- [Check generated constructors](recipes/recipe-schemas/recipe-schema-generated.md)
- [Check schema functions](recipes/recipe-schemas/recipe-shape-functions.md)
- [Check schema visibility](recipes/recipe-schemas/recipe-schema-visibility.md)
- [Check that a recipe schema has keys](recipes/recipe-schemas/guide-matches-schema.md)
- [Check whether a field is always written](recipes/recipe-schemas/recipe-shape-key-write.md)
- [Check whether a field is excluded](recipes/recipe-schemas/recipe-shape-key-excluded.md)
- [Check which fields are optional](recipes/recipe-schemas/recipe-optional-fields.md)
- [Choose an ID field](recipes/recipe-schemas/recipe-shape-unique-id.md)
- [Choose several ID fields](recipes/recipe-schemas/recipe-shape-unique-ids.md)
- [Count included recipe keys](recipes/recipe-schemas/recipe-shape-included.md)
- [Count input fields](recipes/recipe-schemas/recipe-schema-inputs.md)
- [Count output fields](recipes/recipe-schemas/recipe-schema-outputs.md)
- [Count recipe constructors](recipes/recipe-schemas/recipe-schema-constructors.md)
- [Count recipe post-processors](recipes/recipe-schemas/recipe-schema-processors.md)
- [Count required arguments](recipes/recipe-schemas/recipe-schema-required.md)
- [Find an ingredient schema key](recipes/recipe-schemas/recipe-schema-key.md)
- [Find the primary cooking time function](recipes/recipe-schemas/recipe-primary.md)
- [List aliases for cooking time](recipes/recipe-schemas/recipe-names.md)
- [List cooking time functions](recipes/recipe-schemas/recipe-functions.md)
- [List fields used for unique recipe IDs](recipes/recipe-schemas/recipe-shape-unique.md)
- [List recipe schema fields](recipes/recipe-schemas/recipe-keys.md)
- [List the two-argument constructor fields](recipes/recipe-schemas/recipe-constructor-fields.md)
- [Override a constructor value](recipes/recipe-schemas/recipe-shape-override.md)
- [Override a local schema type](recipes/recipe-schemas/recipe-shape-type.md)
- [Read a recipe key role](recipes/recipe-schemas/recipe-shape-key-role.md)
- [Read field roles](recipes/recipe-schemas/recipe-roles.md)
- [Read input field positions](recipes/recipe-schemas/recipe-input-index.md)
- [Register a recipe schema](recipes/recipe-schemas/register-a-recipe-schema.md)

### Recipe viewer

- [Add a recipe viewer entry](recipes/recipe-viewer/add-viewer-entry.md)
- [Add recipe viewer information](recipes/recipe-viewer/viewer-information.md)
- [Define recipe viewer subtypes](recipes/recipe-viewer/viewer-subtypes.md)
- [Group recipe viewer entries](recipes/recipe-viewer/group-viewer-entries.md)
- [Remove a recipe viewer category](recipes/recipe-viewer/remove-viewer-category.md)
- [Remove a recipe viewer entry](recipes/recipe-viewer/remove-viewer-entry.md)
- [Remove recipes from a viewer](recipes/recipe-viewer/remove-viewer-recipes.md)
- [Request complete entry removal](recipes/recipe-viewer/remove-viewer-entry-completely.md)

### Registries

- [Access the registry condition context](data/registries/guide-access-context.md)
- [Check if a registry map is a copy](data/registries/inspect-registry-copy.md)
- [Check membership in an item tag](data/registries/reg-tag.md)
- [Check whether the block registry has entries](data/registries/guide-access-blocks.md)
- [Check whether the item registry has entries](data/registries/guide-access-items.md)
- [Compare tag loading with tag membership](data/registries/guide-access-planks.md)
- [Compare two ways to find the block registry](data/registries/guide-access-registry.md)
- [Count available registries](data/registries/guide-access-list.md)
- [Count registered items](data/registries/reg-size.md)
- [Find a sound by ID](data/registries/util-registry.md)
- [Get the underlying registry access](data/registries/guide-access-access.md)
- [Inspect the fallback registry key](data/registries/reg-key.md)
- [Locate the item stack parsing cache](data/registries/guide-access-cache.md)
- [Look up a registered block](data/registries/block-lookup.md)
- [Look up the item registry by key](data/registries/guide-access-lookup.md)
- [Read a tag\u2019s values and keys](data/registries/reg-values.md)
- [Read registry access](data/registries/reg-access.md)
- [Read the generic damage source ID](data/registries/guide-access-damage.md)
- [Read the registry behind a tag](data/registries/reg-holders.md)
- [Resolve an item registry entry](data/registries/reg-entry.md)
- [Sample entries from a tag](data/registries/reg-sample.md)
- [Select an item with a seed](data/registries/reg-random.md)
- [Wrap the item registry by ID](data/registries/guide-access-wrapper.md)

### Scheduling

- [Cancel a pending server task by ID](utilities/scheduling/scheduler-cancel-id.md)
- [Cancel a pending task](utilities/scheduling/server-task-cancel.md)
- [Cancel a scheduled task by ID](utilities/scheduling/server-task-cancel-id.md)
- [Cancel a task during the same tick](utilities/scheduling/scheduler-order.md)
- [Read a background calculation](utilities/scheduling/util-async.md)
- [Repeat a task every two ticks](utilities/scheduling/server-task-repeat-ticks.md)
- [Repeat a task on a timer](utilities/scheduling/server-task-repeat-time.md)
- [Reschedule a task](utilities/scheduling/server-task-again.md)
- [Reschedule with a new delay](utilities/scheduling/server-task-delay.md)
- [Reset a private task queue](utilities/scheduling/scheduler-reset.md)
- [Run a background task](utilities/scheduling/util-finish.md)
- [Run code on a tick interval](utilities/scheduling/run-code-on-a-tick-interval.md)
- [Schedule a callback after a duration](utilities/scheduling/server-task-time.md)
- [Schedule a callback in ticks](utilities/scheduling/server-task-ticks.md)
- [Schedule a repeating server callback](utilities/scheduling/schedule-a-repeating-server-callback.md)
- [Schedule a server callback](utilities/scheduling/schedule-a-server-callback.md)

### Scripting basics

- [Beans and explicit getters](../scripting/beans.md)
- [Global object](../scripting/global.md)
- [Persistent data](../scripting/persistent-data.md)
- [Script headers](../scripting/headers.md)

### Server helpers

- [Check for a dedicated server](utilities/server-helpers/server-dedicated.md)
- [Check the entity iterator](utilities/server-helpers/server-entities.md)
- [List connected players](utilities/server-helpers/server-players.md)
- [Look up a missing entity](utilities/server-helpers/server-entity.md)
- [Look up the Overworld](utilities/server-helpers/server-level.md)

### Setup and first steps

- [Your first script](../get-started/first-script.md)

### Specialized recipes

- [Add a fade color to a firework star](recipes/specialized-recipes/recipe-firework-star-fade.md)
- [Clone a written book](recipes/specialized-recipes/recipe-book-cloning.md)
- [Craft a decorated pot](recipes/specialized-recipes/recipe-decorated-pot.md)
- [Craft a firework star](recipes/specialized-recipes/recipe-firework-star.md)
- [Craft firework rockets](recipes/specialized-recipes/recipe-firework-rocket.md)
- [Craft tipped arrows](recipes/specialized-recipes/recipe-tipped-arrow.md)
- [Decorate a shield](recipes/specialized-recipes/recipe-shield-decoration.md)
- [Duplicate a black banner](recipes/specialized-recipes/recipe-black-banner-duplicate.md)
- [Dye a bundle](recipes/specialized-recipes/recipe-black-bundle.md)
- [Dye leather boots](recipes/specialized-recipes/recipe-leather-boots-dyed.md)
- [Extend a map](recipes/specialized-recipes/recipe-map-extending.md)
- [Repair items by crafting](recipes/specialized-recipes/recipe-repair-item.md)

### Strings

- [Check numeric parsing](data/strings/string-check.md)
- [Check regular expression flags](data/strings/guide-patterns-flag-i.md)
- [Convert a pattern back to a string](data/strings/guide-patterns-roundtrip.md)
- [Format an item name](data/strings/string-case.md)
- [Match a string pattern](data/strings/util-regex.md)
- [Match a string without regard to case](data/strings/guide-patterns-match.md)
- [Normalize event names](data/strings/string-event.md)
- [Parse a regular expression](data/strings/guide-patterns-parse-simple.md)
- [Parse numbers with a fallback](data/strings/string-number.md)
- [Read a pattern with a missing delimiter](data/strings/guide-patterns-unfinished-pattern.md)
- [Read regular expression flag masks](data/strings/guide-patterns-mask-im.md)

### Tag helpers

- [Check for registry elements during tag loading](data/tag-helpers/guide-collections-tag-count.md)
- [Check tag membership for an oak log](data/tag-helpers/guide-collections-holder-block-positive.md)
- [Check tag membership for oak planks](data/tag-helpers/guide-collections-holder-item-positive.md)
- [Check tag membership for water](data/tag-helpers/guide-collections-holder-fluid-positive.md)
- [Create a biome tag key](data/tag-helpers/tag-key-biome.md)
- [Create a block tag key](data/tag-helpers/tag-key-block.md)
- [Create a fluid tag key](data/tag-helpers/tag-key-fluid.md)
- [Create a mob type tag key](data/tag-helpers/tag-key-entitytype.md)
- [Create an item tag key](data/tag-helpers/tag-key-item.md)
- [Get the event that owns a tag wrapper](data/tag-helpers/guide-collections-tag-event.md)
- [Look up an element ID during tag loading](data/tag-helpers/guide-collections-tag-stick.md)
- [Read a tag wrapper’s identifier](data/tag-helpers/guide-collections-tag-id.md)
- [Read tag keys for an oak log](data/tag-helpers/guide-collections-holder-block-keys.md)
- [Read tag keys for oak planks](data/tag-helpers/guide-collections-holder-item-keys.md)
- [Read tag keys for water](data/tag-helpers/guide-collections-holder-fluid-keys.md)
- [Read tags by block](data/tag-helpers/tag-stream-byblock.md)
- [Read tags by block state](data/tag-helpers/tag-stream-byblockstate.md)
- [Read tags by entity](data/tag-helpers/tag-stream-byentity.md)
- [Read tags by entity type](data/tag-helpers/tag-stream-byentitytype.md)
- [Read tags by fluid](data/tag-helpers/tag-stream-byfluid.md)
- [Read tags by item](data/tag-helpers/tag-stream-byitem.md)
- [Read tags by item stack](data/tag-helpers/tag-stream-byitemstack.md)

### Text components

- [Add a web link](data/text-components/text-click-link.md)
- [Add hover text](data/text-components/text-hover.md)
- [Attach a command to text](data/text-components/text-click-run.md)
- [Build action labels](data/text-components/text-icons-actions.md)
- [Build arithmetic labels](data/text-components/text-icons-arithmetic.md)
- [Build component labels](data/text-components/text-icons-components.md)
- [Build dynamic text components](data/text-components/text-special.md)
- [Build information and warning messages](data/text-components/text-warn.md)
- [Build resource labels](data/text-components/text-icons-types.md)
- [Build status labels](data/text-components/text-icons-status.md)
- [Clear a text color](data/text-components/text-clear-color.md)
- [Create a file click event](data/text-components/text-click-file.md)
- [Create item lore](data/text-components/text-lore.md)
- [Create plain text](data/text-components/text-literal.md)
- [Format text from a tag](data/text-components/text-tag.md)
- [Insert a small space](data/text-components/text-icons-space.md)
- [Inspect styled text and siblings](data/text-components/text-structure.md)
- [Join text components](data/text-components/text-join.md)
- [Link to a book page](data/text-components/text-click-page.md)
- [Read nested text components](data/text-components/iterate-text-components.md)
- [Resolve a translation with translatable](data/text-components/text-translatable.md)
- [Resolve a translation with translate](data/text-components/text-translate.md)
- [Select an icon from a boolean](data/text-components/text-icons-boolean.md)
- [Set a clipboard action](data/text-components/text-click-copy.md)
- [Set a font](data/text-components/text-font.md)
- [Set shift-click insertion text](data/text-components/text-insertion.md)
- [Suggest a command](data/text-components/text-click-suggest.md)
- [Toggle bold text](data/text-components/text-bold.md)
- [Toggle italic text](data/text-components/text-italic.md)
- [Toggle obfuscated text](data/text-components/text-obfuscated.md)
- [Toggle strikethrough text](data/text-components/text-strikethrough.md)
- [Toggle underlined text](data/text-components/text-underlined.md)
- [Walk a sequence of components](data/text-components/text-iterate.md)

### Time and durations

- [Choose a time conversion](utilities/time-and-durations/compare-durations.md)
- [Add a whole TickDuration to an instant](utilities/time-and-durations/guide-clock-add.md)
- [Add an explicit tick count with TemporalUnit](utilities/time-and-durations/guide-clock-add-unit.md)
- [Check duration strings with readDuration()](utilities/time-and-durations/guide-clock-parse-1m-5s.md)
- [Check whether a tick unit measures time or dates](utilities/time-and-durations/guide-clock-precision.md)
- [Convert one tick to milliseconds](utilities/time-and-durations/guide-clock-millis.md)
- [Convert text to a temporal amount with wrapTemporalAmount()](utilities/time-and-durations/guide-clock-temporal.md)
- [Convert text to milliseconds with wrapDuration()](utilities/time-and-durations/guide-clock-wrap.md)
- [Count ticks between two instants with between](utilities/time-and-durations/guide-clock-between.md)
- [Format a tick count with toString()](utilities/time-and-durations/guide-clock-single.md)
- [Format milliseconds with msToString()](utilities/time-and-durations/guide-clock-format-short.md)
- [Read a duration using its own tick unit](utilities/time-and-durations/guide-clock-units.md)
- [Read an integer tick count with intTicks()](utilities/time-and-durations/guide-clock-integer.md)
- [Read the system clock](utilities/time-and-durations/util-time.md)
- [Read the tick count with ticks()](utilities/time-and-durations/guide-clock-count.md)
- [Subtract a whole TickDuration from an instant](utilities/time-and-durations/guide-clock-subtract.md)
- [Use a zero-length duration](utilities/time-and-durations/guide-clock-zero.md)

### Tool materials

- [Compare iron material and tier properties](items/tool-materials/compare-tools.md)
- [Compare tool material damage bonuses](items/tool-materials/compare-damage-bonuses.md)
- [Read durability on an iron material copy (durability)](items/tool-materials/util-material-durability.md)
- [Read durability on an iron tier copy (uses)](items/tool-materials/util-tier-durability.md)
- [Read enchantability on an iron material copy](items/tool-materials/util-material-enchantability.md)
- [Read enchantability on an iron tier copy](items/tool-materials/util-tier-enchantability.md)
- [Read mining speed on an iron material copy](items/tool-materials/util-material-speed.md)
- [Read mining speed on an iron tier copy](items/tool-materials/util-tier-speed.md)
- [Read the incorrect-blocks tag on an iron material copy](items/tool-materials/util-material-drops.md)
- [Read the incorrect-blocks tag on an iron tier copy](items/tool-materials/util-tier-drops.md)
- [Read the repair tag on an iron material copy](items/tool-materials/util-material-repair.md)
- [Read the repair tag on an iron tier copy](items/tool-materials/util-tier-repair.md)
- [Set durability on an iron material copy (durability)](items/tool-materials/util-material-set-durability.md)
- [Set durability on an iron tier copy (uses)](items/tool-materials/util-tier-set-durability.md)
- [Set enchantability on an iron material copy](items/tool-materials/util-material-set-enchantability.md)
- [Set enchantability on an iron tier copy](items/tool-materials/util-tier-set-enchantability.md)
- [Set mining speed on an iron material copy](items/tool-materials/util-material-set-speed.md)
- [Set mining speed on an iron tier copy](items/tool-materials/util-tier-set-speed.md)
- [Set the incorrect-blocks tag on an iron material copy](items/tool-materials/util-material-set-drops.md)
- [Set the incorrect-blocks tag on an iron tier copy](items/tool-materials/util-tier-set-drops.md)
- [Set the repair tag on an iron material copy](items/tool-materials/util-material-set-repair.md)
- [Set the repair tag on an iron tier copy](items/tool-materials/util-tier-set-repair.md)

### Utilities

- [Cache a calculated value](utilities/utilities/util-lazy.md)
- [Read a time-limited value](utilities/utilities/util-expire.md)
- [Repeat a random sequence](utilities/utilities/util-random.md)

### Verification tools

- [Check whether a mod is loaded](../verification/check-whether-a-mod-is-loaded.md)
- [Check whether a mod is loaded](diagnostics/verification-tools/util-mod-check.md)

### Version checks

- [Read the game version number](diagnostics/version-checks/util-version-number.md)
- [Read the game version string](diagnostics/version-checks/util-version-string.md)
- [Read the KubeJS build version](diagnostics/version-checks/util-kube-version.md)
- [Read the Minecraft version](diagnostics/version-checks/util-game-version.md)

### World blocks

- [Find neighboring blocks](world/world-blocks/world-neighbors.md)
- [Inspect possible log drops](world/world-blocks/world-drops.md)
- [Locate the clicked block](world/world-blocks/player-level.md)
- [Read a block dimension and biome](world/world-blocks/world-dimension.md)
- [Read light and sky access](world/world-blocks/world-light.md)
- [Replace a gold block with an oak log](world/world-blocks/world-replace.md)
- [Test block predicates](world/world-blocks/world-filter.md)

### World effects

- [Choose an explosion particle and sound](world/world-effects/explosion-particles.md)
- [Create a visual lightning bolt](world/world-effects/level-flash.md)
- [Launch a firework above a block](world/world-effects/level-rocket.md)
- [Send happy villager particles](world/world-effects/level-particles.md)
- [Send particles with the limiter override](world/world-effects/level-force-particles.md)
- [Set the player associated with a visual bolt](world/world-effects/level-flash-player.md)
