---
title: Craft and change recipes
topic_id: tasks.craft-and-change-recipes
kind: directory
directory: true
---

## Crafting

- [Add a shaped recipe](../server/add-shaped.md)
- [Add a shapeless recipe](../server/add-shapeless.md)
- [Change the crafted stack](../server/modify-result.md)
- [Count matching recipes](../server/count-recipes.md)
- [Find ingredients on the grid](../server/find-grid-items.md)
- [Keep empty columns in a pattern](../server/no-shrink.md)
- [Lock a shaped recipe to its original layout](../server/pin-pattern.md)
- [Look up a recipe function by type](../server/recipe-function.md)
- [Prevent a mirrored recipe](../server/no-mirror.md)
- [Require a stage for a shaped recipe](../server/stage-shaped.md)
- [Require a stage for a shapeless recipe](../server/stage-shapeless.md)
- [Set the group of a shapeless recipe](../server/set-group.md)

## Recipe serializers

- [Accept a fluid or item in one field](../startup/schema-mixed.md)
- [Access a result by schema key](../server/result-key.md)
- [Add a deserialized shaped recipe](../server/add-deserialized-recipe.md)
- [Apply a custom string rule](../startup/filtered-string.md)
- [Check a recipe component for empty values](../server/component-empty-check.md)
- [Check a recipe function for createRecipe](../server/recipe-type-exposure.md)
- [Check for a crafting result callback](../server/read-result-callback.md)
- [Check which crafting changes reach the client](../client/recipe-sync.md)
- [Combine output names in a recipe ID](../startup/recipe-output-array-id.md)
- [Convert recipe time to ticks](../startup/schema-time.md)
- [Count ingredient actions on a loaded recipe](../server/read-ingredient-actions.md)
- [Find the smithing trim function](../server/smithing-trim-function.md)
- [Inspect a recipe's component map](../server/recipe-values.md)
- [Limit a recipe number to a range](../startup/schema-range.md)
- [Mark a namespace's serializers as special](../server/flag-special-mod.md)
- [Override special recipe flags](../server/special-recipe-flags.md)
- [Read a fluid in a recipe component](../startup/schema-fluid.md)
- [Read a loaded recipe stage](../server/read-recipe-stage.md)
- [Read an item in a recipe component](../startup/schema-item.md)
- [Read negative recipe values](../startup/schema-negative.md)
- [Read the schema of a recipe](../server/recipe-schema.md)
- [Rebuild a recipe from its component values](../server/rebuild-recipe.md)
- [Register a basic recipe schema](../startup/basic-recipe-keys.md)
- [Serialize an input fluid](../server/read-input-fluid.md)
- [Serialize an input item](../server/read-input-item.md)
- [Serialize an output fluid](../server/read-output-fluid.md)
- [Serialize an output item](../server/read-output-item.md)
- [Use vanilla crafting serializers in server-only mode](../server/server-only-serializer.md)
- [Validate a recipe map](../startup/component-map-validation.md)
- [Validate a recipe string](../startup/schema-string.md)
- [Write a block state in a recipe schema](../startup/schema-block-state.md)
- [Write a scaled recipe duration](../startup/time-scale.md)

## Taking results

- [Choose where to handle a crafted result](../server/crafting-sides.md)
- [Choose where to handle a smelted result](../server/smelting-sides.md)
- [Detect a collected furnace result](../server/smelted.md)
- [Detect a crafted item](../server/crafted.md)
- [Read inventory changes](../server/inventory-changed.md)
- [Require a minimum stack size for the result](../server/conditional-hoe-result.md)

## Finding recipes

- [Check a filter before removing recipes](../server/custom-filter.md)
- [Check one recipe's ingredients and result](../server/match-one.md)
- [Check whether a recipe changed](../server/changed.md)
- [Check whether a recipe exists](../server/contains-recipe.md)
- [Combine recipe filters](../server/combine-filters.md)
- [Compare original and newly added recipes](../server/recipe-tracking.md)
- [Find matching IDs](../server/find-recipe-ids.md)
- [Find recipe objects](../server/find-recipes.md)
- [Load a recipe from JSON](../server/custom-json.md)
- [Merge recipe fields](../server/merge.md)
- [Print available recipe types](../server/available-types.md)
- [Print recipe types in use](../server/used-types.md)
- [Print sample recipes](../server/random-samples.md)
- [Read the original recipe result](../server/original-result.md)
- [Remove a recipe inside a callback](../server/remove-one.md)
- [Replace a recipe input](../server/replace-input.md)
- [Replace a recipe output](../server/replace-output.md)
- [Stream matching recipes](../server/recipe-stream.md)
- [Tell whether a recipe was edited](../server/recipe-change-state.md)
- [Visit each matching recipe](../server/for-each-recipe.md)
- [Write a recipe stage marker](../server/stage-marker.md)

## Cooking

- [Blast raw gold](../server/add-blasting.md)
- [Cook cod on a campfire](../server/add-campfire.md)
- [Smelt raw iron](../server/add-smelting.md)
- [Smoke beef](../server/add-smoking.md)

## Workstations

- [Cut stone slabs](../server/add-stonecutting.md)
- [Upgrade a diamond hoe](../server/add-smithing.md)

## Crafting remainders

- [Check ingredient actions on a client](../server/sync-ingredient-actions.md)
- [Consume a container](../server/consume-ingredient.md)
- [Damage a returned tool](../server/damage-ingredient.md)
- [Keep an ingredient](../server/keep-ingredient.md)
- [Register a custom ingredient action](../server/custom-ingredient-action.md)
- [Replace a crafting remainder](../server/replace-ingredient.md)

## Ingredients

- [Accept either ingredient](../server/ingredient-helper-or.md)
- [Combine ingredient choices](../server/ingredient-union.md)
- [Match items in a tag](../server/ingredient-helper-tag.md)
- [Exclude an ingredient](../server/ingredient-subtract.md)
- [Filter an ingredient by NBT](../server/custom-nbt.md)
- [Filter stacks with a predicate](../server/custom-ingredient.md)
- [Set an ingredient count](../server/input-count-overload.md)
- [Require both ingredient conditions](../server/ingredient-helper-and.md)
- [Require both ingredient tests](../server/ingredient-intersection.md)
- [Set an output chance](../server/output-chance-overload.md)
- [Set the ingredient count](../server/ingredient-count.md)
- [Exclude birch from the log tag](../server/ingredient-helper-subtract.md)
