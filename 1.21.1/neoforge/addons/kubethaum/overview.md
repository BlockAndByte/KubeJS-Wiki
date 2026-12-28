---
title: "KubeThaum"
topic_id: addon.kubethaum.overview
kind: addon
addon_id: kubethaum
section: Addons
---

Use KubeThaum to edit research trees and recipes, manage player progress, work with essentia and respond to Thaumaturge events.

## Tested versions

These examples ran in a local Minecraft 1.21.1 world with NeoForge 21.1.268, KubeJS 2101.7.2-build.381, Rhino 2101.2.8-build.91, Thaumaturge 1.1.1 and KubeThaum 1.4. The test included Curios 9.6.1 and Lithostitched 1.8.1.

[CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubethaum) · [Source code](https://github.com/BMProjects-Development/KubeThaum)

## Start here

Save the scripts on these pages in `kubejs/server_scripts/`. Use a test world with commands enabled. Start with one example and install any prerequisites linked on its page.

| What do you want to do? | Start with | How to check it |
| --- | --- | --- |
| Create a Thaumonomicon entry | [Field Notes](field-notes.md) | Run `/kubethaum check` with permission level 2, then reopen the world. |
| Connect a scan to research | [Unlock Field Notes with dirt](dirt-notes.md) | Tap Use, then hold it for a full scan. |
| Craft a shaped recipe | [Make a brick](bench-pair.md) | Compare one clay ball with two side by side. |
| Define a blueprint | [Freeze ice](dust-ice.md) | Use the dust on stone and then ice. Check both blocks after a few seconds. |
| Choose a knowledge reward | [Award aspect points](scan-award.md) | Compare the aspect pool with the [category balance](stage-pay.md). |
| Add a recipe | [Transform clay with Salis Mundus](dust-clay.md) | Run `/reload`, use the dust on clay and wait for terracotta. |
| Change an infusion result | [Repair an axe](matrix-repair.md) | Compare damage before and after the infusion. |
| Add runic shielding | [Add a runic charge](matrix-shield.md) | Check the charge on the finished item. |
| Add an aspect | [Register an aspect](codec-aspect.md) | Reopen the world and compare both color values in `logs/kubejs/server.log`. |
| Check a spell | [Read Heal power](heal-setting.md) | Compare two settings with the same wand. |

## When a change does not appear

The research checker reads research callbacks. It cannot validate every recipe or spell. Reopen the world after research or registry changes. Use `/reload` for recipe changes. Check `logs/latest.log` for decoding errors. If a registry entry refers to another entry loading at the same time, try [generating a registry file](registry-entry.md).

If you see a translation key instead of a title, check the selected game language and put the `ClientEvents.lang` listener in `kubejs/client_scripts/`. In an English client test, `research.kubejs.freeze` resolved to “Ice studies” with an `en_us` entry. This checked the translated text only. See the [Frost translation example](https://github.com/BMProjects-Development/KubeThaum/blob/main/examples/standalone/08_registries/client_scripts/frost_lang.js).

KubeThaum 1.4 was tested here without the separate KubeJS Thaumaturge addon. Look for `ThaumProgress` and `ThaumData` in the examples on these pages.

The addon authors also maintain [research](https://github.com/BMProjects-Development/KubeThaum/blob/main/docs/guide-en.md), [recipe](https://github.com/BMProjects-Development/KubeThaum/blob/main/docs/recipes-en.md) and [API guides](https://github.com/BMProjects-Development/KubeThaum/blob/main/docs/api-en.md), plus [standalone examples](https://github.com/BMProjects-Development/KubeThaum/tree/main/examples/standalone). See the [recipe scripts](https://github.com/BMProjects-Development/KubeThaum/tree/main/examples/standalone/07_recipes) and [registry scripts](https://github.com/BMProjects-Development/KubeThaum/tree/main/examples/standalone/08_registries) for more setups. Check their examples against the version installed in your pack.

## Guides

Use the examples individually in a test world. Some commands grant or erase research. The Survival guides use game interactions such as casting a wand or dropping items into crucibles. The other spell and crafting guides identify tests that dispatched events directly. Each guide describes what the test observed.

## Wands, jars and essentia

- [Change the vis in a wand](wand-vis.md)
- [Check how much a phial accepts](phial.md)
- [Copy a wand with a new vis balance](wand-copy.md)
- [Create and identify Aer crystals](aer-crystals.md)
- [Fill and drain a jar item](jar-item.md)
- [Inspect a placed essentia jar](jar-check.md)
- [Set an essentia filter on a tube](tube-filter.md)
- [Transfer essentia between placed jars](jar-transfer.md)

## Research entries and categories

- [Adapt a copy of a research entry](research-copy.md)
- [Add a research note to Alumentum](addendum.md)
- [Change the order of an existing research category](category-edit.md)
- [Check whether a research entry exists](check-research-entry.md)
- [Connect a new entry to existing research](research-links.md)
- [Create a research category](category.md)
- [Create a research entry](field-notes.md)
- [Edit the requirements of a research stage](stage-edit.md)
- [Inspect raw research data](inspect-tree.md)
- [Match item components and charge for a research structure](stage-components.md)
- [Reorder the stages of a research copy](stage-order.md)
- [Replace an existing research entry](replace-entry.md)
- [Require a structure in a research stage](construct.md)
- [Require an item to unlock research](research-rule.md)
- [Set research category artwork](category-art.md)

## Recipes and data maps

- [Add an Infernal Furnace bonus](kubethaum-infernal-bonus.md)
- [Add runic shielding with a flint offering](matrix-shield.md)
- [Adjust a crucible aspect cost](aspect-cost.md)
- [Assign base aspects to an item](base-aspects.md)
- [Change an aspect field before registration](codec-aspect.md)
- [Create a research condition without a stage](gate-entry.md)
- [Define a scripted Victus spell effect](victus-part.md)
- [Fire a clay block with Salis Mundus](dust-clay.md)
- [Freeze ice with a custom blueprint](dust-ice.md)
- [Infuse iron boots with Swift](matrix-swift.md)
- [Keep a stage condition positive](gate-positive.md)
- [Load a research entry from JSON](registry-entry.md)
- [Negate a stage condition](gate-negative.md)
- [Rebuild the Infernal Furnace trigger](dust-furnace.md)
- [Reduce iron axe damage to one at an infusion altar](matrix-repair.md)
- [Remove an Infernal Furnace bonus](remove-infernal-bonus.md)
- [Remove the base aspect entry for sticks](remove-aspects.md)
- [Replace an Infernal Furnace bonus](replace-infernal-bonus.md)
- [Replace the base aspects of flint](replace-aspects.md)
- [Require a particular research stage](require-stage.md)
- [Require research on a crucible recipe](require-entry.md)
- [Set research on the recipe builder](recipe-stage.md)
- [Transform a block from a tag with Salis Mundus](dust-sand.md)
- [Turn gravel into clay in a crucible](crucible-gravel.md)

## Aura, taint, warp and scanning

- [Award two aspect points with Scanning](scan-award.md)
- [Change ecological pressure](pressure.md)
- [Check whether a chunk can accept more vis](aura-room.md)
- [Compare equipped warp with the boots in hand](boots-warp.md)
- [Compare sanity soap with and without Warp Ward](soap-ward.md)
- [Give a player normal warp once](warp.md)
- [Give blue ice a scan key](scan-frost.md)
- [Inspect a location for taint](taint-check.md)
- [Measure temporary warp after using sanity soap](soap-warp.md)
- [Observe blue ice scan checks](scan-listener.md)
- [Preview a vis drain and restore it](drain-vis.md)
- [Preview and remove flux](flux.md)
- [Read the aspects of an item and an entity](scan-aspects.md)
- [Read the local aura](aura.md)
- [Register and remove a taint seed position](seed-position.md)
- [Scan an item for a player](scan-stack.md)

## Research progress and knowledge

- [Advance Field Notes by using a book](book-sticks.md)
- [Advance research after meeting a requirement](advance-ready.md)
- [Attempt a research stage with requirements](advance-notes.md)
- [Award alchemy theory when Field Notes unlocks](notes-theory.md)
- [Award theory on a specific research stage change](stage-pay.md)
- [Check a player’s research status](research-state.md)
- [Check research progress from a book interaction](scan-progress.md)
- [Complete a research category](finish-alchemy.md)
- [Complete one research entry](finish-notes.md)
- [Detect a research unlock](on-unlocked.md)
- [Detect research completion](on-completed.md)
- [Forget a research entry](forget-notes.md)
- [Grant Alumentum research](grant-alchemy.md)
- [Grant all research to a test player](all-research.md)
- [Prepare Alumentum prerequisites](prepare-alchemy.md)
- [Read a knowledge balance during the award callback](award-reader.md)
- [Read a knowledge gain](on-knowledge.md)
- [Read the previous and new research stages](on-advanced.md)
- [Reset a test player’s research](reset-research.md)
- [Revoke Alumentum research](revoke-alchemy.md)
- [Set a specific research stage](skip-notes.md)
- [Set and add theory points](alchemy-points.md)
- [Start Field Notes with a dirt scan](dirt-notes.md)
- [Toggle a research popup flag](popup-notes.md)
- [Trace knowledge awards during a dirt scan](meter-knowledge.md)
- [Unlock Field Notes after scanning a cow](research-cow.md)
- [Unlock a research entry](open-notes.md)

## Spells and focus inscription

- [Cancel a node with no targets](spell-empty-node.md)
- [Cancel weak spell effects](spell-weak-effect.md)
- [Change spell power and vis cost](spell-cast.md)
- [Change the power of a spell effect](spell-effect.md)
- [Count targets at a spell node](spell-node.md)
- [Delay a scripted spell continuation](delay-spell.md)
- [Inspect a spell target and caster](spell-trace.md)
- [Keep only entity targets at a spell node](filter-targets.md)
- [Keep the first spell target](spell-first-hit.md)
- [Limit inscription complexity](spell-complexity-limit.md)
- [Log the block face hit by a spell](spell-hit-face.md)
- [Log the focus after a spell cast](spell-casted.md)
- [Read the cost of inscribing a spell](spell-inscribe.md)
- [Redirect a missed spell to its caster](spell-miss.md)
- [Reject spells above a vis limit](spell-vis-limit.md)
- [Request spell effects at a hit position](spell-fx.md)
- [Stop a named scripted spell](scripted-spell.md)

## Crafting callbacks

- [Change a wand payment for arcane crafting](arcane-wand.md)
- [Change an infusion result](infusion-result.md)
- [Change the aspects of a dissolved item](decompose.md)
- [Change the crystals required for arcane crafting](arcane-crystals.md)
- [Log an infusion result at its matrix](matrix-log.md)
- [Read a crucible result](crucible-result.md)
- [Set the aura cost of an arcane craft](arcane-aura.md)
- [Waive an arcane crafting cost](arcane-cost.md)

## Casting with a wand in Survival

- [Add flux after a funded instant cast](aura-cast-flux.md)
- [Award one theory point per instant cast](wand-training.md)
- [Award theory when Heal targets an entity](wand-practice.md)
- [Block instant spells at a warp threshold](warp-limit.md)
- [Block wand casts in high-flux chunks](wand-flux.md)
- [Block wand casts while holding a book](wand-stop.md)
- [Cap temporary warp from charged spells](charge-warp.md)
- [Check for a taint origin before casting](taint-origin.md)
- [Check research when a charged wand releases](charge-notes.md)
- [Check whether a depleted wand reaches spellCast](wand-dry.md)
- [Compare a cast style with its script name](cast-style-value.md)
- [Compare projectile launch and impact times](wand-flight.md)
- [Compare short and full wand charges](wand-release.md)
- [Compare two ways to look up a caster’s aura chunk](aura-cast-chunk.md)
- [Detect spell effects that hit the caster](wand-heal.md)
- [Discount wand casts using alchemy theory points](wand-theory.md)
- [Double healing power with an off-hand emerald](wand-boost.md)
- [Halve the base vis cost with an off-hand diamond](wand-discount.md)
- [Identify the block hit by a breaking bolt](wand-stone.md)
- [Log each pulse of a channeled wand](wand-pulses.md)
- [Log the casting style of an equipped focus](wand-style.md)
- [Log the creature healed by a bolt](wand-creature.md)
- [Prevent casting with a warping offhand item](wand-offhand-warp.md)
- [Protect stone from the Break spell](wand-guard.md)
- [Read the aspect and color of a Heal effect](heal-context.md)
- [Read the configured power of a Heal node](heal-setting.md)
- [Read the power of a charged wand spell](wand-charged.md)
- [Read the targets of a scripted spell](script-targets.md)
- [Redirect a healing bolt from a cow to yourself](wand-route.md)
- [Remove up to three flux after an instant cast](wand-cleanup.md)
- [Request taint fibre growth after a cast](fibre-growth.md)
- [Require nearby aura without spending it](wand-aura-check.md)
- [Require the second page of Field Notes to cast](wand-notes.md)
- [Stop a channeled spell at half health](wand-cutoff.md)
- [Stop channel pulses when research is revoked](channel-notes.md)
- [Trace a missed bolt by cast ID](wand-sky.md)
- [Trace the spell parts a wand executes](wand-path.md)

## Crucible crafting in Survival

- [Compare adjacent research stages at a crucible](crucible-stages.md)
- [Craft clay with Ignis from coal](crucible-coal.md)
- [Find the crucible that produced clay](clay-source.md)
- [Identify the player behind a crucible result](clay-maker.md)
- [Identify the player who dropped coal into a crucible](coal-dropper.md)
- [Let sticks supply the aspects of coal](crucible-substitute.md)
- [Locate the crucible that dissolved a stick](pot-source.md)
- [Log the number of clay balls crafted](crucible-output.md)
- [Retire a crucible recipe after research](crucible-early.md)
- [Spend two aspects in one crucible craft](crucible-pair.md)
- [Test research access at a working crucible](crucible-access.md)
- [Watch a stick dissolve in a boiling crucible](crucible-drop.md)

## Wand charging and scanning in Survival

- [Check a block after a Thaumometer scan](meter-block.md)
- [Distinguish a recorded cow scan from scan eligibility](meter-known.md)
- [Measure Ignis gained from an aura node](wand-node.md)
- [Stop using a wand above an Ignis limit](wand-guard-charge.md)

## Arcane workbench crafting in Survival

- [Charge Ignis for a wand-paid arcane craft](bench-ignis.md)
- [Compare recipe cost with workbench affordability](bench-read.md)
- [Craft two bricks at an arcane workbench](bench-brick.md)
- [Reduce repeated crystal costs by one](bench-discount.md)
- [Require a book for a seven-vis craft](bench-pass.md)
- [Require two kinds of crystal at the arcane workbench](bench-crystals.md)
- [Set a wand payment and clear the aura cost](bench-no-aura.md)
- [Test a high aura requirement](bench-expensive.md)
- [Turn two clay balls into bricks in a row](bench-pair.md)
- [Waive an unaffordable arcane workbench cost](bench-waiver.md)

## Focus inscription in Survival

- [Check the inscription location and spell summary](focus-summary.md)
- [Compare a focus draft with the spell that gets cast](focus-follow.md)
- [Disable channeled focus inscription](focus-style.md)
- [Keep one XP level after inscribing a focus](focus-reserve.md)
- [Require a book for tier 3 focus inscription](focus-book.md)
- [Track the start of a focus inscription](focus-start.md)

## Smelting and essentia transport in Survival

- [Apply an Aer label to a placed jar](jar-mark.md)
- [Check a filter tube before and after placement](tube-terra.md)
- [Check a jar filter after placement](jar-label.md)
- [Check how much Aer a phial can collect](phial-test.md)
- [Check whether a full phial fits in a normal jar](phial-room.md)
- [Compare overflow in normal and void jars](jar-overflow.md)
- [Give a filled jar that retains Aer when placed](jar-place.md)
- [Move Terra from a working alembic to a jar](alembic-terra.md)
- [Read a jar supplied by an essentia tube](tube-monitor.md)
- [Set a placed filter tube with a filled phial](tube-phial.md)
- [Top up a nearly full normal jar](jar-top-up.md)
