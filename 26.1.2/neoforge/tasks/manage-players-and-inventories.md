---
title: Manage players and inventories
topic_id: tasks.manage-players-and-inventories
kind: directory
directory: true
---

## Advancements

- [Check advancement display data](../server/server-advancement-display.md)
- [Check an advancement](../server/player-advancement.md)
- [Find a child advancement](../server/server-advancement-children.md)
- [Get an advancement icon](../server/server-advancement-icon.md)
- [Grant and revoke an advancement](../server/player-advancement-cycle.md)
- [Read advancement display text](../server/server-advancement-text.md)
- [Read an advancement description](../server/server-advancement-description.md)
- [Read an advancement parent](../server/server-advancement-parent.md)
- [Read an advancement title](../server/server-advancement-title.md)

## Attributes

- [Add to movement speed](../server/entity-speed-add.md)
- [Apply an attribute modifier](../server/player-attribute.md)
- [Attach an attribute by category](../startup/attribute-category.md)
- [Attach an attribute to monsters](../startup/attribute-monster.md)
- [Create a boolean attribute](../startup/attribute-boolean.md)
- [Enable attribute synchronization](../startup/attribute-sync.md)
- [Register a player attribute](../startup/register-a-player-attribute.md)
- [Scale base movement speed](../server/entity-speed-scale.md)
- [Scale total movement speed](../server/entity-speed-total.md)
- [Select entity types for an attribute](../startup/attribute-filter.md)
- [Set an attribute range](../startup/attribute-range.md)
- [Set base movement speed](../server/entity-speed-base.md)
- [Set negative attribute sentiment](../startup/attribute-negative.md)
- [Set neutral attribute sentiment](../startup/attribute-neutral.md)
- [Set positive attribute sentiment](../startup/attribute-positive.md)
- [Understand vanilla attributes](../startup/attribute-reference.md)

## Effects and potions

- [Add an effect attribute modifier](../startup/mob-effect-modifier.md)
- [Add an explicit effect instance](../startup/potion-explicit.md)
- [Add Speed to a potion](../startup/potion-basic.md)
- [Choose a neutral effect category](../startup/mob-effect-category.md)
- [Combine two potion effects](../startup/potion-multiple.md)
- [Register a beneficial effect](../startup/mob-effect-beneficial.md)
- [Register a harmful effect](../startup/mob-effect-harmful.md)
- [Register a mob effect](../startup/register-a-mob-effect.md)
- [Register a potion](../startup/register-a-potion.md)
- [Register an instant effect](../startup/mob-effect-instant.md)
- [Run an effect tick callback](../startup/mob-effect-tick.md)
- [Set a potion amplifier](../startup/potion-level.md)
- [Set a potion duration](../startup/potion-time.md)
- [Set an effect color](../startup/mob-effect-color.md)
- [Set potion visibility](../startup/potion-particles.md)
- [Set the potion icon flag](../startup/potion-icon.md)
- [Supply a hidden potion effect](../startup/potion-hidden.md)
- [Turn off instant application](../startup/mob-effect-toggle.md)

## Experience

- [Add experience levels](../server/player-levels.md)
- [Add experience points](../server/player-experience.md)
- [Change levels after adding points](../server/player-xp-mix.md)
- [Read a player’s experience](../server/player-xp.md)
- [Set an experience level](../server/player-set-level.md)
- [Set experience points](../server/player-set-points.md)

## Health and hunger

- [Add exhaustion](../server/player-exhaustion.md)
- [Add food and saturation](../server/player-meal.md)
- [Read a player’s food level](../server/player-food.md)
- [Restore a player’s health](../server/player-heal.md)

## Inventories

- [Capture and restore inventory contents](../server/player-snapshot.md)
- [Check both hands for an item](../server/player-held.md)
- [Check for a missing item](../server/inventory-local-find-missing.md)
- [Check if an inventory is mutable](../server/inventory-local-mutable.md)
- [Check stored inventory snapshots](../server/server-snapshots.md)
- [Check whether a slot accepts a stack](../server/inventory-local-validate.md)
- [Check whether a slot accepts or releases items](../server/check-slot-permissions.md)
- [Clear all slots](../server/inventory-local-clear-all.md)
- [Clear matching stacks](../server/inventory-local-clear-match.md)
- [Count a single item type](../server/inventory-local-count-items.md)
- [Count all items in a container](../server/inventory-local-count-all.md)
- [Count items and occupied slots](../server/inventory-count.md)
- [Count occupied slots](../server/inventory-local-occupied.md)
- [Count slots containing an item](../server/inventory-local-occupied-match.md)
- [Equip an item in each hand](../server/player-hands.md)
- [Find a matching item slot](../server/inventory-local-find-match.md)
- [Find the container behind a barrel](../server/inventory-container.md)
- [Find the first occupied slot](../server/inventory-local-find-first.md)
- [Give a diamond hoe](../server/player-give.md)
- [Give an item in hand](../server/player-give-hand.md)
- [Insert without choosing a slot](../server/inventory-local-insert-any.md)
- [Inspect barrel slots](../server/inventory-check.md)
- [Inspect the inventory change listener](../server/player-listener.md)
- [Mark the inventory changed](../server/player-update.md)
- [Preview a slot insertion](../server/inventory-local-simulate-insert.md)
- [Preview an extraction](../server/inventory-local-simulate-extract.md)
- [Read a barrel inventory](../server/world-slots.md)
- [Read and restore the cursor stack](../server/player-cursor.md)
- [Read player inventory sizes](../server/player-inventory.md)
- [Read the container contents](../server/inventory-local-contents.md)
- [Read the inventory dimensions](../server/inventory-local-dimensions.md)
- [Read the open inventory](../server/player-grid.md)
- [Read the slot limit](../server/inventory-local-limit.md)
- [Select a hotbar slot](../server/player-slot.md)
- [Set entity equipment](../server/player-equipment.md)
- [Simulate inserting a stack](../server/inventory-insert.md)
- [Simulate removing an item](../server/inventory-extract.md)

## Notifications

- [Build a text notification](../server/text-notice-message.md)
- [Build a titled notification](../server/text-notice-title.md)
- [Check notification text shadow](../server/text-notice-shadow.md)
- [Check the default notification icon](../server/text-notice-icon.md)
- [Read optional notification colors](../server/text-notice-colors.md)
- [Read the default notification duration](../server/text-notice-duration.md)
- [Send a notification object](../server/player-toast-data.md)
- [Send a player notification](../server/player-toast.md)

## Player events

- [Change a chat component](../server/chat.md)
- [Decorate a chat component](../server/decorate-chat.md)
- [Inspect a player clone](../server/clone.md)
- [Inspect a player respawn](../server/respawn.md)
- [Inspect a stage addition](../server/stage-added.md)
- [Inspect a stage removal](../server/stage-removed.md)
- [Log a player advancement](../server/advancement.md)
- [Log a player joining](../server/login.md)
- [Log a player leaving](../server/logout.md)
- [Run every 100 player ticks](../server/player-tick.md)
- [Track a chest closing](../server/chest-close.md)
- [Track a chest opening](../server/chest-open.md)
- [Track a feather entering a slot](../server/inventory-slot.md)
- [Track a menu closing](../server/inventory-close.md)
- [Track a menu opening](../server/inventory-open.md)

## Player helpers

- [Apply an item cooldown](../server/player-cooldown.md)
- [Apply held item wear](../server/player-wear-held.md)
- [Apply helmet wear](../server/player-wear-equip.md)
- [Boost gliding movement](../server/player-flight.md)
- [Check a grounded elytra boost](../server/player-glide.md)
- [Check line of sight](../server/player-sight.md)
- [Check player type](../server/player-type.md)
- [Check the local-player flag](../server/player-self.md)
- [Check the player spawn helper](../server/player-spawn-check.md)
- [Find a player by name in the current dimension](../server/lookup-normalized-name.md)
- [Locate the clicked block](../server/player-level.md)
- [Look for nearby players](../server/world-players.md)
- [Read a player profile](../server/player-profile.md)
- [Read player movement speed](../server/player-speed-read.md)
- [Read player stages](../server/player-stage.md)
- [Search for a chicken in the player’s line of sight](../server/player-menu-ray.md)
- [Send a chat message](../server/player-tell.md)
- [Send a status message](../server/player-message.md)
- [Set a respawn location](../server/player-spawn.md)
- [Temporarily switch a Survival player to Creative](../server/player-mode.md)
- [Trace a player’s view](../server/player-ray.md)

## Player menus

- [Add a button to a menu](../server/player-menu-button.md)
- [Change the row count of a chest menu](../server/player-menu-change-rows.md)
- [Choose a chest menu slot by position](../server/player-menu-lookup.md)
- [Close a server menu](../server/player-menu-dismiss.md)
- [Configure a chest menu slot](../server/player-menu-slot.md)
- [Count inventory clicks in a chest menu](../server/player-menu-inventory-clicks.md)
- [Fill three adjacent chest menu slots](../server/player-menu-slots.md)
- [Handle a double click in a chest menu](../server/player-menu-double-clicked.md)
- [Handle a hotbar swap in a chest menu](../server/player-menu-swapped.md)
- [Handle a left click in a chest menu](../server/player-menu-left-clicked.md)
- [Handle a middle click in a chest menu](../server/player-menu-middle-clicked.md)
- [Handle a right click in a chest menu](../server/player-menu-right-clicked.md)
- [Handle a shift-left click in a chest menu](../server/player-menu-shift-left-clicked.md)
- [Handle a shift-right click in a chest menu](../server/player-menu-shift-right-clicked.md)
- [Handle the drop key in a chest menu](../server/player-menu-thrown.md)
- [Open a nine-slot chest menu](../planned/chest-screen-delivery.md)
- [Open a one-row chest menu](../server/player-chest.md)
- [Open a two-row inventory](../server/player-menu-rows.md)
- [Open an inventory menu](../server/player-menu-inventory.md)
- [Read the current menu](../server/player-menu.md)
- [Read the position of a clicked menu slot](../server/player-menu-click-position.md)
- [Refresh a chest menu or open a new page](../server/player-menu-refresh.md)
- [Set inventory menu dimensions](../server/player-menu-size.md)

## Player permissions

- [Check operator status](../server/player-operator.md)
- [Check permission levels](../server/player-permission.md)
- [Read a player's permission thresholds](../server/permission-thresholds.md)

## Player statistics

- [Add to a player statistic](../server/player-stat-add.md)
- [Check the jump statistic](../server/stat-jump.md)
- [Read block and entity statistics](../server/stat-blocks.md)
- [Read item use statistics](../server/stat-items.md)
- [Read player activity totals](../server/stat-mobs.md)
- [Read player damage statistics](../server/stat-damage.md)
- [Read player movement statistics](../server/player-stats.md)
- [Read player time counters](../server/stat-timers.md)
- [Read the jump statistic](../server/util-stat.md)
- [Read the server statistics counter](../server/player-counter-read.md)
