---
title: Addons
topic_id: core.addons.index
kind: directory
section: Addons
directory: true
---

Check the name in your mod list before copying a script. Expand an addon for its guides and project links.

**Which addon do I need?**

- **Curios** · [KubeCurios](#kubecurios) covers ring callbacks and `CuriosUtils`. [KubeJSCurios](#kubejscurios) covers slots, capabilities and equipment.
- **Research and magic** · [KubeThaum](#kubethaum) covers research gates and recipe notes. [KubeJS Thaumaturge](#kubejs-thaumaturge) covers wands, spells and essentia.
- **Quests** · [FTB Quests KubeJS Events](#ftb-quests-kubejs-events) reacts to FTB Quests. [KubeUI](#kubeui) defines its own quests and screens.
- **Files** · Choose [FilesJS](#filesjs) for file operations and JSON or [KubeJS CSV](#kubejs-csv) for rows and columns.
- **Storage** · [AppliedJS](#appliedjs) covers AE2 upgrades and recipes, [ME Infinity Cell](#me-infinity-cell) supplies items and fluids, and [Custom Disks JS](#custom-disks-js) configures Refined Storage disks.

## Installed addons

<details class="addon-group" id="apotheosisjs" markdown="1">
<summary>ApotheosisJS<span>Salvaging, gems, affixes and spawners</span></summary>

- [Add a bonus to salvaging](apotheosisjs/apotheosisjs-salvage-bonus.md)
- [Apply an armor affix and check its level](apotheosisjs/apotheosisjs-inspect-affix.md)
- [Check whether a gem fits](apotheosisjs/apotheosisjs-sockets.md)
- [Create a gem and read its purity](apotheosisjs/apotheosisjs-gem.md)
- [Create a random gem for a player](apotheosisjs/apotheosisjs-random.md)
- [Enable a potion charm](apotheosisjs/apotheosisjs-charm.md)
- [Exclude a diamond hoe from loot categories](apotheosisjs/apotheosisjs-disable-category.md)
- [Fill all three gem cutting slots](apotheosisjs/apotheosisjs-cut-book.md)
- [Find the material for a rarity](apotheosisjs/apotheosisjs-rarity.md)
- [Prepare a custom effect charm](apotheosisjs/apotheosisjs-charm-custom.md)
- [Prevent salvaging a diamond chestplate](apotheosisjs/apotheosisjs-salvage-cancel.md)
- [Read base armor](apotheosisjs/apotheosisjs-armor.md)
- [Read the configured enchantment limit](apotheosisjs/apotheosisjs-enchantment.md)
- [Remove a socketed gem](apotheosisjs/apotheosisjs-gem-remove.md)
- [Replace salvaging outputs](apotheosisjs/apotheosisjs-salvage-replace.md)
- [Set a spawner item's spawn count](apotheosisjs/apotheosisjs-stat.md)
- [Set enchanting stats for a diamond block](apotheosisjs/apotheosisjs-eterna.md)
- [Set the critical multiplier against pigs](apotheosisjs/apotheosisjs-crit-damage.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs) &#183; [Source code](https://github.com/hp3081925122/ApotheosisJS) &#183; [Documentation](https://github.com/hp3081925122/ApotheosisJS/wiki)

</details>

<details class="addon-group" id="appliedjs" markdown="1">
<summary>AppliedJS<span>AE2 upgrade slots, inscriber recipes and transformations</span></summary>

- [Adjust AE2 upgrade slots](appliedjs/appliedjs-upgrades.md)
- [Check a transform recipe for a circumstance](appliedjs/appliedjs-transform-field.md)
- [Choose inscriber input positions](appliedjs/appliedjs-slots.md)
- [Cool water into ice](appliedjs/appliedjs-entropy.md)
- [Press fluix dust in an inscriber](appliedjs/appliedjs-inscriber.md)
- [Register a charger recipe](appliedjs/appliedjs-charger.md)
- [Register an explosion transformation](appliedjs/appliedjs-transform.md)
- [Set a matter cannon ammunition weight](appliedjs/appliedjs-matter-cannon.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/appliedjs) &#183; [Source code](https://github.com/Y-Xiao233/AppliedJS)

</details>

<details class="addon-group" id="commonjs" markdown="1">
<summary>CommonJS<span>Script side and shared helpers</span></summary>

- [Check the script side](commonjs/commonjs-side.md)
- [Distinguish a server script from its host](commonjs/commonjs-physical.md)
- [Edit a shared list](commonjs/commonjs-array.md)
- [Listen for value writes](commonjs/commonjs-watch.md)
- [Reload a shared configuration](commonjs/commonjs-config.md)
- [Reply to a client request](commonjs/commonjs-reply.md)
- [Request an item ID from the server](commonjs/commonjs-request.md)
- [Update a shared object](commonjs/commonjs-object.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/commonjs) &#183; [Source code](https://github.com/hp3081925122/CommonJS) &#183; [Documentation](https://github.com/hp3081925122/CommonJS/wiki)

</details>

<details class="addon-group" id="custom-disks-js" markdown="1">
<summary>Custom Disks JS<span>Refined Storage item and fluid disk capacities</span></summary>

- [Change a custom disk capacity](refined-storage-kubejs-compat-custom-disks-js/customdisksjs-capacity.md)
- [Limit a fluid disk to one bucket](refined-storage-kubejs-compat-custom-disks-js/customdisksjs-fluid-limit.md)
- [Limit a storage disk to 16 items](refined-storage-kubejs-compat-custom-disks-js/customdisksjs-item-limit.md)
- [Set the capacity of a new fluid disk](refined-storage-kubejs-compat-custom-disks-js/customdisksjs-fluid.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/refined-storage-kubejs-compat-custom-disks-js)

</details>

<details class="addon-group" id="entityjs" markdown="1">
<summary>EntityJS<span>Entity types, behavior and interactions</span></summary>

- [EntityJS](entityjs/entityjs.md)
- [Add a block interaction range to cows](entityjs/entityjs-attributes.md)
- [Check a swimming route](entityjs/entityjs-water-route.md)
- [Control damage to a multipart entity](entityjs/entityjs-part-health.md)
- [Count step callbacks on a multipart entity](entityjs/entityjs-part-steps.md)
- [Create ground navigation for a mob](entityjs/entityjs-navigation.md)
- [Define data for individual cows](entityjs/entityjs-data.md)
- [Hide an Eye of Ender trail](entityjs/entityjs-eye-trail.md)
- [Keep zombies on Peaceful](entityjs/entityjs-peaceful.md)
- [Limit target selection to a search box](entityjs/entityjs-target-box.md)
- [Make husks burn in daylight](entityjs/entityjs-daylight.md)
- [Prevent cows from sprinting](entityjs/entityjs-sprint.md)
- [Reuse the cow renderer](entityjs/entityjs-cow-renderer.md)
- [Select a nearby cow as a target](entityjs/entityjs-target.md)
- [Set the scale of cows](entityjs/entityjs-scale.md)
- [Tag a pig while it has a specific name](entityjs/entityjs-beacon.md)
- [Update a mob’s synced value](entityjs/entityjs-update-data.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/entityjs) &#183; [Modrinth](https://modrinth.com/mod/entityjs) &#183; [Source code](https://github.com/liopyu/EntityJS) &#183; [Documentation](https://github.com/liopyu/EntityJS/wiki)

</details>

<details class="addon-group" id="exdeorumkjs" markdown="1">
<summary>ExDeorumKJS<span>Hammer drops and processing recipes</span></summary>

- [Hammer basalt variants](kubejs-ex-deorum/exdeorumkjs-hammer.md)
- [Hammer compressed blackstone](kubejs-ex-deorum/exdeorumkjs-compressed-hammer.md)
- [Inspect the tall flower compost ingredient](kubejs-ex-deorum/exdeorumkjs-flower-input.md)
- [Match a block state against a block ID](kubejs-ex-deorum/exdeorumkjs-match.md)
- [Match a snow layer count](kubejs-ex-deorum/exdeorumkjs-snow.md)
- [Register a mesh without an automatic recipe](kubejs-ex-deorum/exdeorumkjs-mesh.md)
- [Set a barrel material and mining tool](kubejs-ex-deorum/exdeorumkjs-barrel.md)
- [Set the silkworm chance for leaves](kubejs-ex-deorum/exdeorumkjs-crook.md)
- [Sieve crushed blackstone for ancient debris](kubejs-ex-deorum/exdeorumkjs-sieve.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-ex-deorum) &#183; [Source code](https://github.com/NadienDevMC/KubeJS-Ex-Deorum)

</details>

<details class="addon-group" id="filesjs" markdown="1">
<summary>FilesJS<span>File operations, JSON, backups and change notifications</span></summary>

- [FilesJS](filesjs/filesjs.md)
- [Check for a script folder](filesjs/filesjs-directory.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/filesjs) &#183; [Modrinth](https://modrinth.com/mod/filesjs) &#183; [Source code](https://github.com/xiaoliziawa/Files-JS) &#183; [Documentation](https://github.com/xiaoliziawa/Files-JS/blob/main/README-EN.md)
- [Read a changed file in a callback](filesjs/filesjs-changes.md)
- [Read the last line of a file](filesjs/filesjs-lines.md)
- [Stop a directory watcher](filesjs/filesjs-portable-watch.md)

</details>

<details class="addon-group" id="ftb-quests-kubejs-events" markdown="1">
<summary>FTB Quests KubeJS Events<span>FTB Quests chapter, group and quest events</span></summary>

- [Track a chapter group opening and closing](questjs/questjs-chaptergroup.md)
- [Track a chapter opening and closing](questjs/questjs-chapter.md)
- [Track a quest opening and closing](questjs/questjs-quest.md)
- [Use player points in a quest](questjs/questjs-points.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/questjs)

</details>

<details class="addon-group" id="gatewaysjs" markdown="1">
<summary>GatewaysJS<span>Gateway waves and enemies</span></summary>

- [Count active gateway enemies](gatewaysjs/gateways-hook-wavestarted.md)
- [Identify a gateway timeout](gatewaysjs/gateways-hook-failed.md)
- [Identify a gateway wave entity](gatewaysjs/gateways-hook-waveentityspawned.md)
- [Identify a normal gateway](gatewaysjs/gateways-kind.md)
- [Log a gateway opening](gatewaysjs/gateways-hook-opened.md)
- [Log gateway completion](gatewaysjs/gateways-hook-completed.md)
- [Look up a gateway pearl](gatewaysjs/gateways-pearl.md)
- [Prepare a list of gateway rewards](gatewaysjs/gateways-stack-list.md)
- [Prepare a wave reward from JSON](gatewaysjs/gateways-wave-json.md)
- [Register a gateway with Apotheosis invaders](gatewaysjs/gateways-patrol.md)
- [Register a tiered gateway](gatewaysjs/gateways-tier.md)
- [Reward the first gateway wave](gatewaysjs/gateways-hook-waveended.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/gatewaysjs) &#183; [Source code](https://github.com/hp3081925122/gatewaysjs) &#183; [Documentation](https://github.com/hp3081925122/gatewaysjs/wiki)

</details>

<details class="addon-group" id="industrial-foregoing-kubejs" markdown="1">
<summary>Industrial Foregoing KubeJS<span>Machine upgrades and addon values</span></summary>

- [Set explicit machine addon values](kubejs-industrial-foregoing-neoforge/industrialforegoing-values.md)
- [Set machine addon tiers](kubejs-industrial-foregoing-neoforge/industrialforegoing-tiers.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-industrial-foregoing-neoforge) &#183; [Source code](https://github.com/NadienDevMC/KubeJS-Industrial-Foregoing-Neoforge)

</details>

<details class="addon-group" id="irons-jewelry-js" markdown="1">
<summary>Iron's Jewelry JS<span>Jewelry effects and limits</span></summary>

- [Cap a jewelry effect](irons-jewelry-js/ironsjewelry-speed.md)
- [Change a jewelcrafting result](irons-jewelry-js/ironsjewelry-craft.md)
- [Check equipped jewelry and bonuses](irons-jewelry-js/ironsjewelry-equipped.md)
- [Create a pattern scroll](irons-jewelry-js/ironsjewelry-scroll.md)
- [Pass values to a scripted action](irons-jewelry-js/ironsjewelry-extras.md)
- [Read a jewelry action target](irons-jewelry-js/ironsjewelry-target.md)
- [Read a jewelry pattern](irons-jewelry-js/ironsjewelry-pattern.md)
- [Set a healing target](irons-jewelry-js/ironsjewelry-healing.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/irons-jewelry-js) &#183; [Source code](https://github.com/hp3081925122/IronsJewelryJS) &#183; [Documentation](https://github.com/hp3081925122/IronsJewelryJS/wiki)

</details>

<details class="addon-group" id="keybindjs" markdown="1">
<summary>KeyBindJS<span>Key mappings, modifiers and keyboard callbacks</span></summary>

- [KeyBindJS](keybindjs/keybindjs.md)
- [Change a registered key](keybindjs/keybindjs-modify.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/keybindjs) &#183; [Modrinth](https://modrinth.com/mod/keybindjs) &#183; [Source code](https://github.com/yiran1457/KeyBindJS) &#183; [Documentation](https://github.com/yiran1457/KeyBindJS/blob/neoforge-26.1.2/README_EN.md)
- [Leave a mouse click available](keybindjs/keybindjs-mouse.md)
- [List key mapping IDs](keybindjs/keybindjs-ids.md)
- [List the available key names](keybindjs/keybindjs-list.md)
- [Look up a key mapping](keybindjs/keybindjs-lookup.md)
- [Register a keyboard shortcut](keybindjs/keybindjs-keyboard.md)

</details>

<details class="addon-group" id="kubecurios" markdown="1">
<summary>KubeCurios<span>Ring callbacks and CuriosUtils helpers in KubeCurios 1.3.4</span></summary>

- [KubeCurios](kubecurios/kubecurios.md)
- [Add armor and toughness to a ring](kubecurios/kubecurios-armor.md)
- [Adjust damage while wearing a ring](kubecurios/kubecurios-damage.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubecurios) &#183; [Source code](https://github.com/Mxpea/kubecurios) &#183; [Documentation](https://github.com/Mxpea/kubecurios/blob/master/docs/wiki/Home.md)
- [Distinguish damage tags from damage types](kubecurios/kubecurios-filter.md)
- [Grant resistance when hurt](kubecurios/kubecurios-resistance.md)
- [Increase outgoing damage](kubecurios/kubecurios-bonus.md)
- [Read a hit from an equipped ring](kubecurios/kubecurios-hit.md)
- [Run a command from a ring](kubecurios/kubecurios-active.md)
- [Show a beam to a player](kubecurios/kubecurios-beam.md)

</details>

<details class="addon-group" id="kubejei" markdown="1">
<summary>KubeJEI<span>JEI ingredient lists and recipe visibility</span></summary>

- [KubeJEI](kubejei/kubejei.md)
- [Access the JEI configuration manager](kubejei/kubejei-configuration.md)
- [Check whether a JEI category exists](kubejei/kubejei-category-check.md)
- [Hide blasting recipes in JEI](kubejei/kubejei-blasting.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejei) &#183; [Source code](https://github.com/ZZZank/KubeJEI)

</details>

<details class="addon-group" id="kubejs-csv" markdown="1">
<summary>KubeJS CSV<span>Parse CSV rows and read or write tables with CsvIO</span></summary>

- [KubeJS CSV](kubejs-csv/kubejs-csv.md)
- [Check the CSV separator](kubejs-csv/kubejs-csv-separator.md)
- [Compare CSV numbers](kubejs-csv/kubejs-csv-compare.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-csv) &#183; [Source code](https://github.com/ChloePrime/KubeJS-CSV) &#183; [Documentation](https://github.com/ChloePrime/KubeJS-CSV/blob/master/src/main/resources/docs/usage.md)
- [Read CSV numbers in scientific notation](kubejs-csv/kubejs-csv-notation.md)
- [Read duplicate CSV column names](kubejs-csv/kubejs-csv-duplicate.md)
- [Read empty CSV cells](kubejs-csv/kubejs-csv-cells.md)
- [Read numbers and flags from CSV](kubejs-csv/kubejs-csv-values.md)
- [Write CSV rows with different columns](kubejs-csv/kubejs-csv-columns.md)
- [Write only object rows](kubejs-csv/kubejs-csv-skip.md)

</details>

<details class="addon-group" id="kubejs-ender-io" markdown="1">
<summary>KubeJS Ender IO<span>Ender IO recipes and soul conditions</span></summary>

- [Limit a solar soul to nighttime](kubejs-enderio/enderio-solar.md)
- [Read SAG Mill output options](kubejs-enderio/enderio-sag-flags.md)
- [Register a red ME conduit](kubejs-enderio/enderio-red-me.md)
- [Set a vat reagent value](kubejs-enderio/enderio-vat.md)
- [Set an Ender IO range extender](kubejs-enderio/enderio-range.md)
- [Set capacitor values](kubejs-enderio/enderio-capacitor.md)
- [Set engine soul values](kubejs-enderio/enderio-engine.md)
- [Set farm soul values](kubejs-enderio/enderio-farm.md)
- [Set fire crafting output bounds](kubejs-enderio/enderio-fire-count.md)
- [Set grinding ball properties](kubejs-enderio/enderio-grinding.md)
- [Set spawner soul power](kubejs-enderio/enderio-spawner.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-enderio) &#183; [Modrinth](https://modrinth.com/mod/kubejs-enderio) &#183; [Source code](https://github.com/AlmostReliable/kubejs-enderio) &#183; [Documentation](https://docs.almostreliable.com/kubejs-enderio/)

</details>

<details class="addon-group" id="kubejs-oritech" markdown="1">
<summary>KubeJS Oritech<span>Oritech particles and processing</span></summary>

- [Compare Oritech particle impacts](kubejs-oritech/compare-impacts.md)
- [Cancel a diamond particle collision](kubejs-oritech/oritech-cancel-diamond.md)
- [Change how many souls a collector receives](kubejs-oritech/oritech-soul-collection.md)
- [Change pulverizer processing time](kubejs-oritech/oritech-bone-time.md)
- [Consume only the particle with absorb()](kubejs-oritech/oritech-impact-stone.md)
- [Consume the item and particle with absorb(true)](kubejs-oritech/oritech-impact-granite.md)
- [Convert a pulverizer duration to ticks](kubejs-oritech/oritech-duration.md)
- [Pass through andesite with passThrough()](kubejs-oritech/oritech-impact-andesite.md)
- [Read the default cobblestone cost with runDefaultImpact()](kubejs-oritech/oritech-impact-cobblestone.md)
- [Remove a source block](kubejs-oritech/oritech-remove.md)
- [Set a source quality](kubejs-oritech/oritech-source.md)
- [Set item and particle consumption with handle()](kubejs-oritech/oritech-impact-obsidian.md)
- [Set pulverizer time in seconds](kubejs-oritech/oritech-seconds.md)
- [Set the momentum cost with handle(cost)](kubejs-oritech/oritech-impact-diorite.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-oritech) &#183; [Modrinth](https://modrinth.com/mod/kjs-oritech) &#183; [Source code](https://github.com/AlmostReliable/kubejs-oritech) &#183; [Documentation](https://docs.almostreliable.com/kubejs-oritech/)

</details>

<details class="addon-group" id="kubejs-thaumaturge" markdown="1">
<summary>KubeJS Thaumaturge<span>Wands, spells, essentia jars and tube filters</span></summary>

- [Block healing spells on pigs](kubejs-thaumaturge/thaumaturge-heal-veto.md)
- [Build an essentia crystal stack](kubejs-thaumaturge/thaum-crystal.md)
- [Change a tube filter](kubejs-thaumaturge/thaum-filter.md)
- [Charge a copy of a wand](kubejs-thaumaturge/thaumaturge-wand.md)
- [Check a jar for a second aspect](kubejs-thaumaturge/thaum-jar-mix.md)
- [Check a mob for special traits](kubejs-thaumaturge/thaum-mob.md)
- [Check an aspect cost](kubejs-thaumaturge/thaum-aspect-afford.md)
- [Check discovered aspects](kubejs-thaumaturge/thaum-aspect-discovered.md)
- [Clear a focus](kubejs-thaumaturge/thaum-focus-clear.md)
- [Clear a tube filter](kubejs-thaumaturge/thaum-clear-filter.md)
- [Combine two aspect costs](kubejs-thaumaturge/thaum-aspect-cost.md)
- [Compare focus budgets](kubejs-thaumaturge/thaum-budgets.md)
- [Copy a wand with stored vis](kubejs-thaumaturge/thaum-copy-vis.md)
- [Drain a partially filled jar](kubejs-thaumaturge/thaum-jar-drain.md)
- [Fill a jar to its limit](kubejs-thaumaturge/thaum-jar-limit.md)
- [Get the Collect seal](kubejs-thaumaturge/thaum-seal-pickup.md)
- [Handle an unknown seal](kubejs-thaumaturge/thaum-seal-missing.md)
- [Identify a catalyst patch](kubejs-thaumaturge/thaum-patch-field.md)
- [Pause Alumentum research completion](kubejs-thaumaturge/thaumaturge-hold-alumentum.md)
- [Read an aspect balance](kubejs-thaumaturge/thaum-aspect-balance.md)
- [Read spell node order](kubejs-thaumaturge/thaum-spell-order.md)
- [Read spell problems](kubejs-thaumaturge/thaum-problems.md)
- [Read the aspect of an essentia crystal](kubejs-thaumaturge/thaumaturge-aspect.md)
- [Register a compound aspect](kubejs-thaumaturge/thaumaturge-aspect-data.md)
- [Register a golem accessory](kubejs-thaumaturge/thaum-monocle.md)
- [Register a golem arm](kubejs-thaumaturge/thaum-signal-arm.md)
- [Register a larger essentia jar](kubejs-thaumaturge/thaumaturge-jar-capacity.md)
- [Reuse a drained jar](kubejs-thaumaturge/thaum-jar-reuse.md)
- [Scan a diamond when it is used](kubejs-thaumaturge/thaumaturge-scan-diamond.md)
- [Set the warp value of a diamond hoe](kubejs-thaumaturge/thaumaturge-hoe-warp.md)
- [Store a spell on a focus](kubejs-thaumaturge/thaum-focus-store.md)
- [Subtract vis from a wand](kubejs-thaumaturge/thaum-spend-vis.md)
- [Try draining a different aspect](kubejs-thaumaturge/thaum-jar-wrong.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-thaumaturge) &#183; [Source code](https://github.com/Leclowndu93150/KubeJSThaumaturge)

</details>

<details class="addon-group" id="kubejscurios" markdown="1">
<summary>KubeJSCurios<span>Slot definitions and item capabilities in KubeJSCurios 2.0.0</span></summary>

- [KubeJSCurios](kubejs-curios/kubejs-curios.md)
- [Create and reload player slots](kubejs-curios/kubejs-curios-slots.md)
- [Customize items and death drops](kubejs-curios/kubejs-curios-items.md)
- [Read or clear a KubeJSCurios equipment slot](kubejs-curios/kubejs-curios-equipment.md)
- [Render an equipped item](kubejs-curios/kubejs-curios-render.md)
- [Return custom sync data](kubejs-curios/kubejs-curios-sync.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-curios) &#183; [Source code](https://github.com/zhaijineet/KubeJS-Curios)

</details>

<details class="addon-group" id="kubethaum" markdown="1">
<summary>KubeThaum<span>Research prerequisites, recipe notes and Infernal Furnace bonuses</span></summary>

- [Add a recipe note to research](kubethaum/kubethaum-addendum.md)
- [Add an Infernal Furnace bonus](kubethaum/kubethaum-infernal-bonus.md)
- [Check research on a crucible recipe](kubethaum/thaum-gate-copy.md)
- [Keep a positive research gate](kubethaum/thaum-positive.md)
- [Negate a research gate](kubethaum/thaum-negative.md)
- [Read a research category](kubethaum/kubethaum-categories.md)
- [Replace the stages of a research entry](kubethaum/kubethaum-replace-stages.md)
- [Require a research entry](kubethaum/thaum-entry.md)
- [Require a specific research stage](kubethaum/kubethaum-gate.md)
- [Select a research stage](kubethaum/thaum-stage.md)
- [Set a stage on a recipe copy](kubethaum/thaum-gate-stage.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubethaum) &#183; [Source code](https://github.com/BMProjects-Development/KubeThaum) &#183; [Documentation](https://github.com/BMProjects-Development/KubeThaum/tree/main/docs)

</details>

<details class="addon-group" id="kubeui" markdown="1">
<summary>KubeUI<span>Client forms, server actions, balances and custom quests</span></summary>

- [KubeUI](kubeui/kubeui.md)
- [Handle actions and remote screens](kubeui/kubeui-actions.md)
- [Manage balances, shops and transfers](kubeui/kubeui-economy.md)
- [Manage groups, claims and homes](kubeui/kubeui-groups.md)
- [Open a KubeUI form and read the selection](kubeui/kubeui-screens.md)
- [Track quests, skills and dungeons](kubeui/kubeui-quests.md)
- [Track status and combat events](kubeui/kubeui-status.md)
- [Use machines, trades and loot](kubeui/kubeui-machines.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubeui) &#183; [Modrinth](https://modrinth.com/mod/kubeui) &#183; [Source code](https://github.com/Zynora-fr/KubeUI)

</details>

<details class="addon-group" id="lootjs" markdown="1">
<summary>LootJS<span>Loot tables and drop modifiers</span></summary>

- [LootJS](lootjs/lootjs.md)
- [Add a Luck modifier to a drop](lootjs/lootjs-attributes.md)
- [Add bonus chest loot for a hotbar item](lootjs/lootjs-hotbar.md)
- [Add loot for fire damage](lootjs/lootjs-damage-source.md)
- [Check a mob’s Speed effect](lootjs/lootjs-speed-filter.md)
- [Check the minimum loot weight and quality](lootjs/lootjs-weight-floor.md)
- [Choose a loot count format](lootjs/lootjs-count-inputs.md)
- [Convert a loot filter to an item predicate](lootjs/lootjs-food-predicate.md)
- [Limit a stack of sticks](lootjs/lootjs-limit.md)
- [Match all or any tool actions](lootjs/lootjs-tool-actions.md)
- [Preserve a custom name when replacing loot](lootjs/lootjs-preserve.md)
- [Remove loot by index](lootjs/lootjs-index.md)
- [Remove one loot entry by position](lootjs/lootjs-list-removal.md)
- [Repeat a loot action when food is present](lootjs/lootjs-group-food.md)
- [Replace items inside nested loot groups](lootjs/lootjs-nested.md)
- [Restrict a random enchantment](lootjs/lootjs-enchant.md)
- [Select chest loot tables by type](lootjs/lootjs-table-type.md)
- [Set remaining tool durability](lootjs/lootjs-durability.md)
- [Smelt iron ore in a loot pool](lootjs/lootjs-smelt.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/lootjs) &#183; [Modrinth](https://modrinth.com/mod/lootjs) &#183; [Source code](https://github.com/AlmostReliable/lootjs) &#183; [Documentation](https://docs.almostreliable.com/lootjs/)

</details>

<details class="addon-group" id="me-infinity-cell" markdown="1">
<summary>ME Infinity Cell<span>Item and fluid keys and supplies for infinity cells</span></summary>

- [Compare fluid keys](me-infinity-cell/meinfinitycell-fluid.md)
- [Compare item keys](me-infinity-cell/meinfinitycell-key.md)
- [Supply apples and water from one cell](me-infinity-cell/meinfinitycell-orchard.md)
- [Supply items and fluids from one cell](me-infinity-cell/meinfinitycell-multiple.md)
- [Supply one item with an infinity cell](me-infinity-cell/meinfinitycell-single.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/me-infinity-cell) &#183; [Source code](https://github.com/Y-Xiao233/MEInfinityCell)

</details>

<details class="addon-group" id="neo-vitae" markdown="1">
<summary>Neo Vitae<span>Blood orbs and tier requirements</span></summary>

- [Check one Magician orb against two minimum tiers](neovitae/neovitae-minimum.md)
- [Compare listed orbs with stacks that pass the tier check](neovitae/neovitae-orb-tier.md)
- [Compare two blood orbs at tier two](neovitae/neovitae-orb.md)
- [Inspect an alchemy table recipe](neovitae/neovitae-alchemy-input.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/neovitae) &#183; [Modrinth](https://modrinth.com/mod/neovitae) &#183; [Source code](https://github.com/breakinblocks/NeoVitae) &#183; [Documentation](https://github.com/breakinblocks/NeoVitae/wiki)

</details>

<details class="addon-group" id="occultism-kubejs" markdown="1">
<summary>Occultism KubeJS<span>Rituals and entity data</span></summary>

- [Change the entity data in a ritual](occultism-kubejs/occultism-ritual-data.md)
- [Give a summoned allay a glowing outline](occultism-kubejs/occultism-glowing-allay.md)
- [Read an Occultism result string](occultism-kubejs/occultism-parse-result.md)
- [Read the default result weight](occultism-kubejs/occultism-weight-default.md)
- [Set an Occultism result weight](occultism-kubejs/occultism-weight-result.md)
- [Set the count of a ritual result](occultism-kubejs/occultism-results.md)
- [Specify a ritual result count](occultism-kubejs/occultism-count.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/occultism-kubejs) &#183; [Modrinth](https://modrinth.com/mod/occultism-kubejs) &#183; [Source code](https://github.com/klikli-dev/occultism-kubejs)

</details>

<details class="addon-group" id="powah-js" markdown="1">
<summary>Powah JS<span>Charging events and energy costs</span></summary>

- [Add the held stack to a charging event](powahjs/powah-charge-handler.md)
- [Change energy during an orb check](powahjs/powah-orb-check.md)
- [Energize steel in batches](powahjs/powah-steel-batches.md)
- [Generate solar energy at night](powahjs/powah-night.md)
- [Increase Ender Cell capacity with an Eye of Ender](powahjs/powah-extend.md)
- [Keep a diamond’s name when energizing it](powahjs/powah-orb-copy.md)
- [Keep an animal alive during a transformation](powahjs/powah-feed-pig.md)
- [Read a fluid heat source](powahjs/powah-lava.md)
- [Read a solid coolant](powahjs/powah-solid.md)
- [Read Magmator fuel energy](powahjs/powah-fuel.md)
- [Register an energizing recipe](powahjs/powah-niotic.md)
- [Restrict reactor catalysts to blocks](powahjs/powah-reactor-slots.md)
- [Scale the cost of a single energizing recipe](powahjs/powah-one-cost.md)
- [Scale the cost of every energizing recipe](powahjs/powah-all-costs.md)
- [Set a block heat source](powahjs/powah-heat.md)
- [Set a fluid coolant temperature](powahjs/powah-coolant.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/powahjs) &#183; [Source code](https://github.com/hp3081925122/PowahJS) &#183; [Documentation](https://github.com/hp3081925122/PowahJS/wiki)

</details>

<details class="addon-group" id="productive-bees-js" markdown="1">
<summary>Productive Bees JS<span>Bee products and hive output</span></summary>

- [Add a diamond to hive output](productivebeesjs/productivebees-bonus.md)
- [Add flower choices for diamond bees](productivebeesjs/productivebees-flowers.md)
- [Cancel diamond bee pollination](productivebeesjs/productivebees-pollination-handler.md)
- [Change a bee filter key](productivebeesjs/productivebees-filter-handler.md)
- [Define a chance and quantity range](productivebeesjs/productivebees-chanced.md)
- [Detect a position without a hive](productivebeesjs/productivebees-hive.md)
- [Edit a hive upgrade list](productivebeesjs/productivebees-upgrades-handler.md)
- [Fuel a honey generator with water](productivebeesjs/productivebees-generator.md)
- [Increase honey from a centrifuge](productivebeesjs/productivebees-honey.md)
- [Read the purity of a bee gene](productivebeesjs/productivebees-genes.md)
- [Recognize honey delivery](productivebeesjs/productivebees-release-handler.md)
- [Set incubator time and output count](productivebeesjs/productivebees-incubate-torches.md)
- [Set the incubator catalyst count](productivebeesjs/productivebees-incubate-sword.md)
- [Set the incubator input count](productivebeesjs/productivebees-incubate-snow.md)
- [Spawn a bee from an upright oak log](productivebeesjs/productivebees-oak.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/productivebeesjs) &#183; [Source code](https://github.com/hp3081925122/ProductiveBeesJS) &#183; [Documentation](https://github.com/hp3081925122/ProductiveBeesJS/wiki)

</details>

<details class="addon-group" id="renderjs" markdown="1">
<summary>RenderJS<span>Client rendering and information about the hovered stack</span></summary>

- [Check for a hovered stack](renderjs/renderjs-hover.md)
- [Check the physical client](renderjs/renderjs-client.md)
- [Pack a GUI color](renderjs/renderjs-color.md)
- [Read the camera position](renderjs/renderjs-camera.md)
- [Read the scaled window size](renderjs/renderjs-window.md)
- [Register a diamond hoe decoration](renderjs/renderjs-item-decoration.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/renderjs) &#183; [Modrinth](https://modrinth.com/mod/renderjs) &#183; [Source code](https://github.com/ch1335/RenderJS) &#183; [Documentation](https://github.com/ch1335/RenderJS/wiki)

</details>

<details class="addon-group" id="schemajs" markdown="1">
<summary>SchemaJS<span>Recipe fields and ingredient order for modded machines</span></summary>

- [Check default entity weights](schema-js/schemajs-weighted-entities.md)
- [Check the active Matter Cannon schema](schema-js/schemajs-owner.md)
- [Check the order of inscriber ingredients](schema-js/schemajs-inscriber-slots.md)
- [Read the chance of an Ender IO output](schema-js/schemajs-output-chance.md)
- [Register Matter Cannon ammunition](schema-js/schemajs-ammo.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/schema-js) &#183; [Modrinth](https://modrinth.com/mod/schemajs) &#183; [Source code](https://github.com/benbenlaw/Schema-JS) &#183; [Documentation](https://github.com/benbenlaw/Schema-JS/wiki)

</details>

<details class="addon-group" id="summoning-rituals" markdown="1">
<summary>Summoning Rituals<span>Ritual conditions and cancellation</span></summary>

- [Choose a summoning ritual condition](summoningrituals/compare-ritual-conditions.md)
- [Cancel a ritual before it starts](summoningrituals/summoningrituals-stop-start.md)
- [Craft flint and steel at an altar](summoningrituals/summoningrituals-flint-steel.md)
- [Extend an altar pattern](summoningrituals/summoningrituals-extension.md)
- [Find a named block in an altar pattern](summoningrituals/summoningrituals-query.md)
- [Give a ritual reward with a command](summoningrituals/summoningrituals-commands.md)
- [Identify a completed ritual](summoningrituals/summoningrituals-complete-event.md)
- [Identify a starting ritual](summoningrituals/summoningrituals-start-event.md)
- [Limit altar elevation](summoningrituals/summoningrituals-altitude.md)
- [Limit altar light](summoningrituals/summoningrituals-light.md)
- [Limit an altar recipe to the Nether](summoningrituals/summoningrituals-dimension.md)
- [Move an altar item output](summoningrituals/summoningrituals-offset.md)
- [Prepare an altar item output](summoningrituals/summoningrituals-output.md)
- [Require a block beside an altar](summoningrituals/summoningrituals-pattern.md)
- [Require a full moon](summoningrituals/summoningrituals-phase.md)
- [Require a north-facing altar](summoningrituals/summoningrituals-facing.md)
- [Require open sky](summoningrituals/summoningrituals-sky.md)
- [Require rain without thunder](summoningrituals/summoningrituals-rain.md)
- [Restrict a ritual to a biome](summoningrituals/summoningrituals-biome.md)
- [Run a ritual at night](summoningrituals/summoningrituals-hours.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/summoningrituals) &#183; [Modrinth](https://modrinth.com/mod/summoningrituals) &#183; [Source code](https://github.com/AlmostReliable/summoningrituals) &#183; [Documentation](https://docs.almostreliable.com/summoningrituals/)

</details>

<details class="addon-group" id="theurgy-kubejs" markdown="1">
<summary>Theurgy KubeJS<span>Theurgy recipes, sulfur and results</span></summary>

- [Choose the Theurgy result wrapper](theurgy-kubejs/theurgy-count.md)
- [Keep a namespaced Theurgy result](theurgy-kubejs/theurgy-stack-wrapper.md)
- [Register alchemical sulfur](theurgy-kubejs/theurgy-sulfur.md)
- [Use a tag as the source of sulfur](theurgy-kubejs/theurgy-log-sulfur.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/theurgy-kubejs) &#183; [Modrinth](https://modrinth.com/mod/theurgy-kubejs) &#183; [Source code](https://github.com/klikli-dev/theurgy-kubejs)

</details>

## Source repositories for core and dependencies

See [Credits](../credits.md#source-repositories-for-core-and-dependencies) for project links and tested versions.

## Test environment

See [how to check whether a mod is loaded](../verification/check-whether-a-mod-is-loaded.md) using Better Advanced Tooltips.
