---
title: Addons
topic_id: core.addons.index
kind: directory
section: Addons
directory: true
---

Use this section to check optional mods and find integration examples verified for the selected Minecraft, loader, and KubeJS versions.

## Installed addons

### ApotheosisJS

- [Add a bonus to salvaging](apotheosisjs-salvage-bonus.md)
- [Apply an armor affix and check its level](apotheosisjs-inspect-affix.md)
- [Check whether a gem fits](apotheosisjs-sockets.md)
- [Create a gem and read its purity](apotheosisjs-gem.md)
- [Create a random gem for a player](apotheosisjs-random.md)
- [Enable a potion charm](apotheosisjs-charm.md)
- [Exclude a diamond hoe from loot categories](apotheosisjs-disable-category.md)
- [Fill all three gem cutting slots](apotheosisjs-cut-book.md)
- [Find the material for a rarity](apotheosisjs-rarity.md)
- [Prepare a custom effect charm](apotheosisjs-charm-custom.md)
- [Prevent salvaging a diamond chestplate](apotheosisjs-salvage-cancel.md)
- [Read base armor](apotheosisjs-armor.md)
- [Read the configured enchantment limit](apotheosisjs-enchantment.md)
- [Remove a socketed gem](apotheosisjs-gem-remove.md)
- [Replace salvaging outputs](apotheosisjs-salvage-replace.md)
- [Set a spawner item's spawn count](apotheosisjs-stat.md)
- [Set enchanting stats for a diamond block](apotheosisjs-eterna.md)
- [Set the critical multiplier against pigs](apotheosisjs-crit-damage.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs) &#183; [Source code](https://github.com/hp3081925122/ApotheosisJS) &#183; [Documentation](https://github.com/hp3081925122/ApotheosisJS/wiki)

**Sockets and enchantments** A nonzero socket count does not guarantee that a gem fits. Check the item category and test the gem before inserting it. A sword accepted Ballast, but the diamond hoe did not. Canceling a library deposit prevented a points increase even though the helper returned true.

### AppliedJS

- [Adjust AE2 upgrade slots](appliedjs-upgrades.md)
- [Check a transform recipe for a circumstance](appliedjs-transform-field.md)
- [Choose inscriber input positions](appliedjs-slots.md)
- [Cool water into ice](appliedjs-entropy.md)
- [Press fluix dust in an inscriber](appliedjs-inscriber.md)
- [Register a charger recipe](appliedjs-charger.md)
- [Register an explosion transformation](appliedjs-transform.md)
- [Set a matter cannon ammunition weight](appliedjs-matter-cannon.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/appliedjs) &#183; [Source code](https://github.com/Y-Xiao233/AppliedJS)

**Inscriber slots** One input occupies the middle slot. Two inputs use the middle and bottom. With three arguments the order is top, middle, bottom. A null first and third argument also left only the middle slot occupied.

### CommonJS

- [Check the script side](commonjs-side.md)
- [Distinguish a server script from its host](commonjs-physical.md)
- [Edit a shared list](commonjs-array.md)
- [Listen for value writes](commonjs-watch.md)
- [Reload a shared configuration](commonjs-config.md)
- [Reply to a client request](commonjs-reply.md)
- [Request an item ID from the server](commonjs-request.md)
- [Update a shared object](commonjs-object.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/commonjs) &#183; [Source code](https://github.com/hp3081925122/CommonJS) &#183; [Documentation](https://github.com/hp3081925122/CommonJS/wiki)

**Shared player data** A value written using a player as the key could also be read using the profile UUID or its string form. The integrated server reported a server script running inside a physical client.

### Custom Disks JS

- [Change a custom disk capacity](customdisksjs-capacity.md)
- [Limit a fluid disk to one bucket](customdisksjs-fluid-limit.md)
- [Limit a storage disk to 16 items](customdisksjs-item-limit.md)
- [Set the capacity of a new fluid disk](customdisksjs-fluid.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/refined-storage-kubejs-compat-custom-disks-js)

**Disk size and appearance** New item and fluid disks stored 3000 and 2000000 units respectively. The registered item and fluid definitions reported rare and epic, but their stacks both reported common. Check the actual storage size separately from the displayed item settings. Separate disks held exactly 16 apples or 1,000 units of water. Existing disk overrides reported new capacities but retained their original storage limits.

### EntityJS

- [EntityJS](entityjs.md)
- [Add a block interaction range to cows](entityjs-attributes.md)
- [Check a swimming route](entityjs-water-route.md)
- [Control damage to a multipart entity](entityjs-part-health.md)
- [Count step callbacks on a multipart entity](entityjs-part-steps.md)
- [Create ground navigation for a mob](entityjs-navigation.md)
- [Define data for individual cows](entityjs-data.md)
- [Hide an Eye of Ender trail](entityjs-eye-trail.md)
- [Keep zombies on Peaceful](entityjs-peaceful.md)
- [Limit target selection to a search box](entityjs-target-box.md)
- [Make husks burn in daylight](entityjs-daylight.md)
- [Prevent cows from sprinting](entityjs-sprint.md)
- [Reuse the cow renderer](entityjs-cow-renderer.md)
- [Select a nearby cow as a target](entityjs-target.md)
- [Set the scale of cows](entityjs-scale.md)
- [Tag a pig while it has a specific name](entityjs-beacon.md)
- [Update a mob’s synced value](entityjs-update-data.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/entityjs) &#183; [Modrinth](https://modrinth.com/mod/entityjs) &#183; [Source code](https://github.com/liopyu/EntityJS) &#183; [Documentation](https://github.com/liopyu/EntityJS/wiki)

**Navigation** A pig accepted a ground navigator and a water navigator. These checks constructed navigation objects without adding a pig to the world. They do not establish that the animal can follow a route.

### ExDeorumKJS

- [Hammer basalt variants](exdeorumkjs-hammer.md)
- [Hammer compressed blackstone](exdeorumkjs-compressed-hammer.md)
- [Inspect the tall flower compost ingredient](exdeorumkjs-flower-input.md)
- [Match a block state against a block ID](exdeorumkjs-match.md)
- [Match a snow layer count](exdeorumkjs-snow.md)
- [Register a mesh without an automatic recipe](exdeorumkjs-mesh.md)
- [Set a barrel material and mining tool](exdeorumkjs-barrel.md)
- [Set the silkworm chance for leaves](exdeorumkjs-crook.md)
- [Sieve crushed blackstone for ancient debris](exdeorumkjs-sieve.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-ex-deorum) &#183; [Source code](https://github.com/NadienDevMC/KubeJS-Ex-Deorum)

**Block predicates and materials** A stone predicate matched the default stone state. Five registered material variants reported hardness 3.5, required the correct tool, and matched the pickaxe tag but did not match the axe tag.

### FilesJS

- [FilesJS](filesjs.md)
- [Check for a script folder](filesjs-directory.md)
- [Read a changed file in a callback](filesjs-changes.md)
- [Read the last line of a file](filesjs-lines.md)
- [Stop a directory watcher](filesjs-portable-watch.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/filesjs) &#183; [Modrinth](https://modrinth.com/mod/filesjs) &#183; [Source code](https://github.com/xiaoliziawa/Files-JS) &#183; [Documentation](https://github.com/xiaoliziawa/Files-JS/blob/main/README-EN.md)

**File monitoring** The directory watcher reported changes before and after a call to stopWatching with a relative path. The stop event count stayed at zero.

### FTB Quests KubeJS Events

- [Track a chapter group opening and closing](questjs-chaptergroup.md)
- [Track a chapter opening and closing](questjs-chapter.md)
- [Track a quest opening and closing](questjs-quest.md)
- [Use player points in a quest](questjs-points.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/questjs)

**Client quest events** Directly posted chapter group, chapter and quest events each identified the opened or closed object.

### GatewaysJS

- [Count active gateway enemies](gateways-hook-wavestarted.md)
- [Identify a gateway timeout](gateways-hook-failed.md)
- [Identify a gateway wave entity](gateways-hook-waveentityspawned.md)
- [Identify a normal gateway](gateways-kind.md)
- [Log a gateway opening](gateways-hook-opened.md)
- [Log gateway completion](gateways-hook-completed.md)
- [Look up a gateway pearl](gateways-pearl.md)
- [Prepare a list of gateway rewards](gateways-stack-list.md)
- [Prepare a wave reward from JSON](gateways-wave-json.md)
- [Register a gateway with Apotheosis invaders](gateways-patrol.md)
- [Register a tiered gateway](gateways-tier.md)
- [Reward the first gateway wave](gateways-hook-waveended.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/gatewaysjs) &#183; [Source code](https://github.com/hp3081925122/gatewaysjs) &#183; [Documentation](https://github.com/hp3081925122/gatewaysjs/wiki)

**Gateway definitions** The normal gateway list contained a registered gateway whose reported type was normal. A reward wrapper returned its original reward object. These checks did not open a gateway.

### Industrial Foregoing KubeJS

- [Set explicit machine addon values](industrialforegoing-values.md)
- [Set machine addon tiers](industrialforegoing-tiers.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-industrial-foregoing-neoforge) &#183; [Source code](https://github.com/NadienDevMC/KubeJS-Industrial-Foregoing-Neoforge)

**Augment values** The tier-based and direct examples each produced four settings. Their speed, efficiency, processing and range values matched at 3, 0.8, 4 and 5 respectively.

### Iron's Jewelry JS

- [Cap a jewelry effect](ironsjewelry-speed.md)
- [Change a jewelcrafting result](ironsjewelry-craft.md)
- [Check equipped jewelry and bonuses](ironsjewelry-equipped.md)
- [Create a pattern scroll](ironsjewelry-scroll.md)
- [Pass values to a scripted action](ironsjewelry-extras.md)
- [Read a jewelry action target](ironsjewelry-target.md)
- [Read a jewelry pattern](ironsjewelry-pattern.md)
- [Set a healing target](ironsjewelry-healing.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/irons-jewelry-js) &#183; [Source code](https://github.com/hp3081925122/IronsJewelryJS) &#183; [Documentation](https://github.com/hp3081925122/IronsJewelryJS/wiki)

**Pattern access** Creating a Gemset Ring scroll returned a nonempty item. Pattern access was checked separately through the player unlock list. The original list was restored.

### KeyBindJS

- [KeyBindJS](keybindjs.md)
- [Change a registered key](keybindjs-modify.md)
- [Leave a mouse click available](keybindjs-mouse.md)
- [List key mapping IDs](keybindjs-ids.md)
- [List the available key names](keybindjs-list.md)
- [Look up a key mapping](keybindjs-lookup.md)
- [Register a keyboard shortcut](keybindjs-keyboard.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/keybindjs) &#183; [Modrinth](https://modrinth.com/mod/keybindjs) &#183; [Source code](https://github.com/yiran1457/KeyBindJS) &#183; [Documentation](https://github.com/yiran1457/KeyBindJS/blob/neoforge-26.1.2/README_EN.md)

**Key mapping lookup** The built-in jump mapping was present. Looking up an unknown mapping returned null. Passing that result to isDown returned false.

### KubeCurios

- [KubeCurios](kubecurios.md)
- [Add armor and toughness to a ring](kubecurios-armor.md)
- [Adjust damage while wearing a ring](kubecurios-damage.md)
- [Distinguish damage tags from damage types](kubecurios-filter.md)
- [Grant resistance when hurt](kubecurios-resistance.md)
- [Increase outgoing damage](kubecurios-bonus.md)
- [Read a hit from an equipped ring](kubecurios-hit.md)
- [Run a command from a ring](kubecurios-active.md)
- [Show a beam to a player](kubecurios-beam.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubecurios) &#183; [Source code](https://github.com/Mxpea/kubecurios) &#183; [Documentation](https://github.com/Mxpea/kubecurios/blob/master/docs/wiki/Home.md)

**Combat filters** The damage parser classified a fire tag as a tag and the lava damage ID as a single damage type. The formatter displayed −2.5 as 2.5%, zero as 0% and ten as 10%.

### KubeJEI

- [KubeJEI](kubejei.md)
- [Access the JEI configuration manager](kubejei-configuration.md)
- [Check whether a JEI category exists](kubejei-category-check.md)
- [Hide blasting recipes in JEI](kubejei-blasting.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejei) &#183; [Source code](https://github.com/ZZZank/KubeJEI)

**Recipe filtering and category lookup** The direct ID filter missed the torch recipe. Custom predicates matched individual recipes, but mixed lists kept those recipes visible. Filtering the entire blasting category worked. A successful category lookup does not guarantee that a recipe is visible.

### KubeJS CSV

- [KubeJS CSV](kubejs-csv.md)
- [Check the CSV separator](kubejs-csv-separator.md)
- [Compare CSV numbers](kubejs-csv-compare.md)
- [Read CSV numbers in scientific notation](kubejs-csv-notation.md)
- [Read duplicate CSV column names](kubejs-csv-duplicate.md)
- [Read empty CSV cells](kubejs-csv-cells.md)
- [Read numbers and flags from CSV](kubejs-csv-values.md)
- [Write CSV rows with different columns](kubejs-csv-columns.md)
- [Write only object rows](kubejs-csv-skip.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-csv) &#183; [Source code](https://github.com/ChloePrime/KubeJS-CSV) &#183; [Documentation](https://github.com/ChloePrime/KubeJS-CSV/blob/master/src/main/resources/docs/usage.md)

**Column handling** A duplicate column name kept the later value. Reading a missing file returned null. A separate round trip through the writer and parser split a name containing a comma into two cells.

### KubeJS Ender IO

- [Limit a solar soul to nighttime](enderio-solar.md)
- [Read SAG Mill output options](enderio-sag-flags.md)
- [Register a red ME conduit](enderio-red-me.md)
- [Set a vat reagent value](enderio-vat.md)
- [Set an Ender IO range extender](enderio-range.md)
- [Set capacitor values](enderio-capacitor.md)
- [Set engine soul values](enderio-engine.md)
- [Set farm soul values](enderio-farm.md)
- [Set fire crafting output bounds](enderio-fire-count.md)
- [Set grinding ball properties](enderio-grinding.md)
- [Set spawner soul power](enderio-spawner.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-enderio) &#183; [Modrinth](https://modrinth.com/mod/kubejs-enderio) &#183; [Source code](https://github.com/AlmostReliable/kubejs-enderio) &#183; [Documentation](https://docs.almostreliable.com/kubejs-enderio/)

**SAG mill outputs** A stack alone produced chance 1 and an optional flag of false. Passing 0.25 changed only the chance. Passing 0.5 and true set both. Read the flag with isOptional().

### KubeJS Oritech

- [Absorb a particle at stone](oritech-impact-stone.md)
- [Cancel a diamond particle collision](oritech-cancel-diamond.md)
- [Change how many souls a collector receives](oritech-soul-collection.md)
- [Change pulverizer processing time](oritech-bone-time.md)
- [Consume the particle and its item](oritech-impact-granite.md)
- [Convert a pulverizer duration to ticks](oritech-duration.md)
- [Let a particle pass through andesite](oritech-impact-andesite.md)
- [Read the default impact cost](oritech-impact-cobblestone.md)
- [Remove a source block](oritech-remove.md)
- [Set a particle momentum cost](oritech-impact-diorite.md)
- [Set a source quality](oritech-source.md)
- [Set particle consumption flags](oritech-impact-obsidian.md)
- [Set pulverizer time in seconds](oritech-seconds.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-oritech) &#183; [Modrinth](https://modrinth.com/mod/kjs-oritech) &#183; [Source code](https://github.com/AlmostReliable/kubejs-oritech) &#183; [Documentation](https://docs.almostreliable.com/kubejs-oritech/)

**Source quality** A direct dirt entry reported quality 0.75 and an oak log selected through a tag reported 0.5. The following removal checks covered both a direct entry and a tag member.

### KubeJS Thaumaturge

- [Block healing spells on pigs](thaumaturge-heal-veto.md)
- [Build an essentia crystal stack](thaum-crystal.md)
- [Change a tube filter](thaum-filter.md)
- [Charge a copy of a wand](thaumaturge-wand.md)
- [Check a jar for a second aspect](thaum-jar-mix.md)
- [Check a mob for special traits](thaum-mob.md)
- [Check an aspect cost](thaum-aspect-afford.md)
- [Check discovered aspects](thaum-aspect-discovered.md)
- [Clear a focus](thaum-focus-clear.md)
- [Clear a tube filter](thaum-clear-filter.md)
- [Combine two aspect costs](thaum-aspect-cost.md)
- [Compare focus budgets](thaum-budgets.md)
- [Copy a wand with stored vis](thaum-copy-vis.md)
- [Drain a partially filled jar](thaum-jar-drain.md)
- [Fill a jar to its limit](thaum-jar-limit.md)
- [Get the Collect seal](thaum-seal-pickup.md)
- [Handle an unknown seal](thaum-seal-missing.md)
- [Identify a catalyst patch](thaum-patch-field.md)
- [Pause Alumentum research completion](thaumaturge-hold-alumentum.md)
- [Read an aspect balance](thaum-aspect-balance.md)
- [Read spell node order](thaum-spell-order.md)
- [Read spell problems](thaum-problems.md)
- [Read the aspect of an essentia crystal](thaumaturge-aspect.md)
- [Register a compound aspect](thaumaturge-aspect-data.md)
- [Register a golem accessory](thaum-monocle.md)
- [Register a golem arm](thaum-signal-arm.md)
- [Register a larger essentia jar](thaumaturge-jar-capacity.md)
- [Reuse a drained jar](thaum-jar-reuse.md)
- [Scan a diamond when it is used](thaumaturge-scan-diamond.md)
- [Set the warp value of a diamond hoe](thaumaturge-hoe-warp.md)
- [Store a spell on a focus](thaum-focus-store.md)
- [Subtract vis from a wand](thaum-spend-vis.md)
- [Try draining a different aspect](thaum-jar-wrong.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubejs-thaumaturge) &#183; [Source code](https://github.com/Leclowndu93150/KubeJSThaumaturge)

**Essentia containers** A stack of three Aer crystals reported the Aer aspect. A stick reported zero capacity and moved no essentia when filled or drained. A placed normal jar accepted essentia through the top face. Transfers through an unsupported face moved nothing.

### KubeThaum

- [Add a recipe note to research](kubethaum-addendum.md)
- [Add an Infernal Furnace bonus](kubethaum-infernal-bonus.md)
- [Build a research gate](kubethaum-gate.md)
- [Build a research gate](thaum-entry.md)
- [Check research on a crucible recipe](thaum-gate-copy.md)
- [Keep a positive research gate](thaum-positive.md)
- [Negate a research gate](thaum-negative.md)
- [Read a research category](kubethaum-categories.md)
- [Replace the stages of a research entry](kubethaum-replace-stages.md)
- [Select a research stage](thaum-stage.md)
- [Set a stage on a recipe copy](thaum-gate-stage.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/kubethaum) &#183; [Source code](https://github.com/BMProjects-Development/KubeThaum) &#183; [Documentation](https://github.com/BMProjects-Development/KubeThaum/tree/main/docs)

**Research delivery** With both Thaumaturge integrations installed, the direct research handler delivered once on world startup. The Alumentum entry and Alchemy category were available. A script reload alone did not deliver that callback.

### LootJS

- [LootJS](lootjs.md)
- [Add a Luck modifier to a drop](lootjs-attributes.md)
- [Add bonus chest loot for a hotbar item](lootjs-hotbar.md)
- [Add loot for fire damage](lootjs-damage-source.md)
- [Check a mob’s Speed effect](lootjs-speed-filter.md)
- [Check the minimum loot weight and quality](lootjs-weight-floor.md)
- [Choose a loot count format](lootjs-count-inputs.md)
- [Convert a loot filter to an item predicate](lootjs-food-predicate.md)
- [Limit a stack of sticks](lootjs-limit.md)
- [Match all or any tool actions](lootjs-tool-actions.md)
- [Preserve a custom name when replacing loot](lootjs-preserve.md)
- [Remove loot by index](lootjs-index.md)
- [Remove one loot entry by position](lootjs-list-removal.md)
- [Repeat a loot action when food is present](lootjs-group-food.md)
- [Replace items inside nested loot groups](lootjs-nested.md)
- [Restrict a random enchantment](lootjs-enchant.md)
- [Select chest loot tables by type](lootjs-table-type.md)
- [Set remaining tool durability](lootjs-durability.md)
- [Smelt iron ore in a loot pool](lootjs-smelt.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/lootjs) &#183; [Modrinth](https://modrinth.com/mod/lootjs) &#183; [Source code](https://github.com/AlmostReliable/lootjs) &#183; [Documentation](https://docs.almostreliable.com/lootjs/)

**Loot entry counts** For a stick entry, a plain number set the count directly. Equal endpoints of eight produced eight sticks. A binomial count with fourteen trials and probability one produced fourteen. Probability zero produced zero.

### ME Infinity Cell

- [Compare fluid keys](meinfinitycell-fluid.md)
- [Compare item keys](meinfinitycell-key.md)
- [Supply apples and water from one cell](meinfinitycell-orchard.md)
- [Supply items and fluids from one cell](meinfinitycell-multiple.md)
- [Supply one item with an infinity cell](meinfinitycell-single.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/me-infinity-cell) &#183; [Source code](https://github.com/Y-Xiao233/MEInfinityCell)

**Resource keys** Direct item and fluid keys matched keys supplied by stack factories. A custom cell name acquired an ME prefix and an Infinity Cell suffix in the displayed name.

### Neo Vitae

- [Check a minimum orb tier](neovitae-minimum.md)
- [Check which orbs meet a tier requirement](neovitae-orb-tier.md)
- [Inspect an alchemy table recipe](neovitae-alchemy-input.md)
- [Match blood orbs by tier](neovitae-orb.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/neovitae) &#183; [Modrinth](https://modrinth.com/mod/neovitae) &#183; [Source code](https://github.com/breakinblocks/NeoVitae) &#183; [Documentation](https://github.com/breakinblocks/NeoVitae/wiki)

**Orb tier matching** The tier ingredient rejected an Apprentice orb at minimum tier two and accepted a Magician orb. The ingredient belongs to the base mod integration. At tier six the list included six orbs, yet none passed the ingredient test.

### Occultism KubeJS

- [Change the entity data in a ritual](occultism-ritual-data.md)
- [Give a summoned allay a glowing outline](occultism-glowing-allay.md)
- [Read an Occultism result string](occultism-parse-result.md)
- [Read the default result weight](occultism-weight-default.md)
- [Set an Occultism result weight](occultism-weight-result.md)
- [Set the count of a ritual result](occultism-results.md)
- [Specify a ritual result count](occultism-count.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/occultism-kubejs) &#183; [Modrinth](https://modrinth.com/mod/occultism-kubejs) &#183; [Source code](https://github.com/klikli-dev/occultism-kubejs)

**Ritual results** A stick result defaulted to count one. Supplying five produced a stack of five. With Theurgy present, the global RecipeResult helper created an Occultism result.

### Powah JS

- [Add the held stack to a charging event](powah-charge-handler.md)
- [Change energy during an orb check](powah-orb-check.md)
- [Energize steel in batches](powah-steel-batches.md)
- [Generate solar energy at night](powah-night.md)
- [Increase Ender Cell capacity with an Eye of Ender](powah-extend.md)
- [Keep a diamond’s name when energizing it](powah-orb-copy.md)
- [Keep an animal alive during a transformation](powah-feed-pig.md)
- [Read a fluid heat source](powah-lava.md)
- [Read a solid coolant](powah-solid.md)
- [Read Magmator fuel energy](powah-fuel.md)
- [Register an energizing recipe](powah-niotic.md)
- [Restrict reactor catalysts to blocks](powah-reactor-slots.md)
- [Scale all energizing costs](powah-all-costs.md)
- [Scale one energizing cost](powah-one-cost.md)
- [Set a block heat source](powah-heat.md)
- [Set a fluid coolant temperature](powah-coolant.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/powahjs) &#183; [Source code](https://github.com/hp3081925122/PowahJS) &#183; [Documentation](https://github.com/hp3081925122/PowahJS/wiki)

**Heat and energy** Lava returned 1000 as a heat source and 10000 as Magmator fuel. Water returned a coolant temperature of zero. The same fluid can have distinct settings in different lookups.

### Productive Bees JS

- [Add a diamond to hive output](productivebees-bonus.md)
- [Add flower choices for diamond bees](productivebees-flowers.md)
- [Cancel diamond bee pollination](productivebees-pollination-handler.md)
- [Change a bee filter key](productivebees-filter-handler.md)
- [Define a chance and quantity range](productivebees-chanced.md)
- [Detect a position without a hive](productivebees-hive.md)
- [Edit a hive upgrade list](productivebees-upgrades-handler.md)
- [Fuel a honey generator with water](productivebees-generator.md)
- [Increase honey from a centrifuge](productivebees-honey.md)
- [Read the purity of a bee gene](productivebees-genes.md)
- [Recognize honey delivery](productivebees-release-handler.md)
- [Set incubator time and output count](productivebees-incubate-torches.md)
- [Set the incubator catalyst count](productivebees-incubate-sword.md)
- [Set the incubator input count](productivebees-incubate-snow.md)
- [Spawn a bee from an upright oak log](productivebees-oak.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/productivebeesjs) &#183; [Source code](https://github.com/hp3081925122/ProductiveBeesJS) &#183; [Documentation](https://github.com/hp3081925122/ProductiveBeesJS/wiki)

**Gene purity** A diamond type gene defaulted to purity 100. An explicit value of 25 was preserved. An input of negative one produced purity one. A honey treat created with 70 retained that value.

### RenderJS

- [Check for a hovered stack](renderjs-hover.md)
- [Check the physical client](renderjs-client.md)
- [Pack a GUI color](renderjs-color.md)
- [Read the camera position](renderjs-camera.md)
- [Read the scaled window size](renderjs-window.md)
- [Register a diamond hoe decoration](renderjs-item-decoration.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/renderjs) &#183; [Modrinth](https://modrinth.com/mod/renderjs) &#183; [Source code](https://github.com/ch1335/RenderJS) &#183; [Documentation](https://github.com/ch1335/RenderJS/wiki)

**Render callbacks** Screen and living entity callbacks ran before and after rendering. These checks establish callback delivery. They do not establish the appearance of a custom model.

### SchemaJS

- [Check default entity weights](schemajs-weighted-entities.md)
- [Check the active Matter Cannon schema](schemajs-owner.md)
- [Check the order of inscriber ingredients](schemajs-inscriber-slots.md)
- [Read the chance of an Ender IO output](schemajs-output-chance.md)
- [Register Matter Cannon ammunition](schemajs-ammo.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/schema-js) &#183; [Modrinth](https://modrinth.com/mod/schemajs) &#183; [Source code](https://github.com/benbenlaw/Schema-JS) &#183; [Documentation](https://github.com/benbenlaw/Schema-JS/wiki)

**Active schemas** The registered AE2 Matter Cannon definition matched the schema supplied by SchemaJS in the tested installation. A matching namespace alone does not establish which integration supplied a recipe.

### Summoning Rituals

- [Cancel a ritual before it starts](summoningrituals-stop-start.md)
- [Craft flint and steel at an altar](summoningrituals-flint-steel.md)
- [Extend an altar pattern](summoningrituals-extension.md)
- [Find a named block in an altar pattern](summoningrituals-query.md)
- [Give a ritual reward with a command](summoningrituals-commands.md)
- [Identify a completed ritual](summoningrituals-complete-event.md)
- [Identify a starting ritual](summoningrituals-start-event.md)
- [Limit altar elevation](summoningrituals-altitude.md)
- [Limit altar light](summoningrituals-light.md)
- [Limit an altar recipe to the Nether](summoningrituals-dimension.md)
- [Move an altar item output](summoningrituals-offset.md)
- [Prepare an altar item output](summoningrituals-output.md)
- [Require a block beside an altar](summoningrituals-pattern.md)
- [Require a full moon](summoningrituals-phase.md)
- [Require a north-facing altar](summoningrituals-facing.md)
- [Require open sky](summoningrituals-sky.md)
- [Require rain without thunder](summoningrituals-rain.md)
- [Restrict a ritual to a biome](summoningrituals-biome.md)
- [Run a ritual at night](summoningrituals-hours.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/summoningrituals) &#183; [Modrinth](https://modrinth.com/mod/summoningrituals) &#183; [Source code](https://github.com/AlmostReliable/summoningrituals) &#183; [Documentation](https://docs.almostreliable.com/summoningrituals/)

**Altar recipe data** An altar definition retained a duration of 75 ticks, a zone width of four and a single combined condition. Its entity output kept a Z offset of three. This checks recipe data before a ritual runs.

### Theurgy KubeJS

- [Choose the Theurgy result wrapper](theurgy-count.md)
- [Keep a namespaced Theurgy result](theurgy-stack-wrapper.md)
- [Register alchemical sulfur](theurgy-sulfur.md)
- [Use a tag as the source of sulfur](theurgy-log-sulfur.md)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/theurgy-kubejs) &#183; [Modrinth](https://modrinth.com/mod/theurgy-kubejs) &#183; [Source code](https://github.com/klikli-dev/theurgy-kubejs)

**Stack results** A stack of three sticks retained count three. Passing a single stick stack and an explicit count of seven produced seven sticks. The explicit Theurgy wrapper selected the correct helper with Occultism installed.

## Source repositories for core and dependencies

- [KubeJS](https://github.com/kube-mods/KubeJS) `26.1.2-8.0.8`
- [Rhino](https://github.com/kube-mods/Rhino) `2101.2.8-build.91`
- [Better Advanced Tooltips](https://github.com/latvian-dev/better-advanced-tooltips) `2601.1.0-build.11`
- [Curios API](https://github.com/TheIllusiveC4/Curios) `15.0.0+26.1.2`
- [GeckoLib](https://github.com/bernie-g/geckolib) `5.5.3`
- [Just Enough Items](https://github.com/mezz/JustEnoughItems) `29.54.0.123`
- [MezzConfig](https://github.com/mezz/MezzConfig) `0.7.1`

## Test environment

The headless suite loads Better Advanced Tooltips 2601.1.0-build.11 alongside KubeJS and Rhino. The mod-detection example verifies that its mod ID resolves at runtime. Feature-specific examples require their own tests.
