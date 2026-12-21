---
title: "Recipe constructor arguments"
topic_id: addon.probejs.constructors
kind: reference
addon_id: probejs
section: Addons
---

Requires [ProbeJS 7.0.0](https://modrinth.com/mod/probejs/version/oiljyqSe).

## What it does

Find the mod namespace and recipe type before choosing a constructor. These checks cover building the recipe. Machine operation also depends on its inputs, power and processing time.

## Recipe constructors by namespace

In a server recipes event, each call returned the expected recipe type and queued one recipe. Removing that object restored the original queue size. These checks stop before serialization or use in a machine. Numbers in parentheses count arguments supplied, including optional ones.

| Loaded mods | Namespace | Constructor (argument count) |
| --- | --- | --- |
| ae2, applied-kubejs, custommeteorjs, farmers-delight, guideme, kubejs-delight | `ae2` | `charger(0)`, `entropy(0)`, `inscriber(0)`, `matter_cannon(0)`, `transform(0)` |
| ae2, applied-kubejs, custommeteorjs, farmers-delight, guideme, kubejs-delight | `farmersdelight` | `cooking(5)`, `cutting(4)` |
| alchemistry, alchemylib, chemlib, kubejs-alchemistry-chemlib | `alchemistry` | `atomizer(2)`, `combiner(2)`, `compactor(2)`, `dissolver(3)`, `fission(3)`, `fusion(3)`, `liquifier(2)` |
| alloy-smelter, alloy-smelter-js | `alloy_smelter_js` | `smelting(6)` |
| alloy-smelter, alloy-smelter-js | `minecraft` | `smelting(4)` |
| animationjs, botania, curios, kubejs-botania, lios-player-animator-api, patchouli, playeranimator | `botania` | `brew(2)`, `elven_trade(2)`, `mana_infusion(4)`, `marimorphosis(5)`, `orechid(3)`, `orechid_ignem(3)`, `petal_apothecary(3)`, `pure_daisy(3)`, `runic_altar(3)`, `terra_plate(3)` |
| apocalypselib, custom-rarity, entityjs, geckojs, geckolib, hpslib, machineryjs, merchantjs, rangedjs | `machineryjs` | `process(1 or 2)` |
| apotheosis, apotheosisjs, apothic-attributes, patchouli, placebo | `apotheosis` | `add_sockets(2)`, `enchanting(3)`, `fletching(2)`, `keep_nbt_enchanting(3)`, `reforging(4)`, `salvaging(2)`, `spawner_modifier(3)` |
| ars-nouveau, arsjs, curios, geckolib, patchouli | `ars_nouveau` | `armor_upgrade(3)`, `book_upgrade(2)`, `budding_conversion(2)`, `caster_tome(6)`, `crush(3)`, `dispel_entity(3)`, `dye(2)`, `enchanting_apparatus(5)`, `enchantment(4)`, `glyph(4)`, `imbuement(5)`, `potion_flask(2)`, `reactive_enchantment(2)`, `scry_ritual(2)`, `spell_write(2)`, `summon_ritual(4)` |
| athena-ctm, ender-io-custom-capacitors, enderio, kubejs-enderio | `enderio` | `alloy_smelting(5)`, `enchanting(3)`, `fire_crafting(4)`, `grinding_ball(5)`, `painting(2)`, `sag_milling(4)`, `slicing(3)`, `soul_binding(7)`, `tank(4)` |
| blood-magic, create, createaddition, kubejs-addon-blood-magic, kubejs-cca, kubejs-create, patchouli | `bloodmagic` | `alchemytable(5)`, `altar(6)`, `arc(8)`, `array(4)`, `soulforge(7)` |
| blood-magic, create, createaddition, kubejs-addon-blood-magic, kubejs-cca, kubejs-create, patchouli | `createaddition` | `charging(4)`, `liquid_burning(2)`, `rolling(2)` |
| bookshelf-lib, botany-pots, kubejs-botany-pots, kubejs-pneumaticcraft, pneumaticcraft-repressurized | `botanypots` | `crop(6)`, `fertilizer(3)`, `soil(5)` |
| bookshelf-lib, botany-pots, kubejs-botany-pots, kubejs-pneumaticcraft, pneumaticcraft-repressurized | `pneumaticcraft` | `amadron(5)`, `assembly_drill(3)`, `assembly_laser(3)`, `explosion_crafting(3)`, `fluid_mixer(6)`, `fuel_quality(3)`, `heat_frame_cooling(3)`, `heat_properties(4)`, `pressure_chamber(3)`, `refinery(3)`, `thermo_plant(9)` |
| cloth-config, kubejs-powah, powah | `powah` | `energizing(3)` |
| cofh-core, kubejs-thermal, kubejs-thermal-augments, thermal-expansion, thermal-foundation | `thermal` | `bottler(4)`, `brewer(4)`, `centrifuge(4)`, `chiller(4)`, `compression_fuel(2)`, `crucible(4)`, `crystallizer(4)`, `disenchantment_fuel(2)`, `fisher_boost(4)`, `furnace(4)`, `gourmand_fuel(2)`, `hive_extractor(3)`, `insolator(5)`, `insolator_catalyst(6)`, `lapidary_fuel(2)`, `magmatic_fuel(2)`, `numismatic_fuel(2)`, `potion_diffuser_boost(4)`, `press(4)`, `pulverizer(4)`, `pulverizer_catalyst(6)`, `pulverizer_recycle(4)`, `pyrolyzer(4)`, `refinery(4)`, `rock_gen(4)`, `sawmill(4)`, `smelter(4)`, `smelter_catalyst(6)`, `smelter_recycle(4)`, `stirling_fuel(2)`, `tree_extractor(3)`, `tree_extractor_boost(3)` |
| configuration, gregtechceu-modern, kubejs-gt-dynamic-render, ldlib, more-gt-material-flags | `gtceu` | `air_scrubber(1 ID)`, `alloy_blast_smelter(1 ID)`, `alloy_smelter(1 ID)`, `arc_furnace(1 ID)`, `assembler(1 ID)`, `assembly_line(1 ID)`, `autoclave(1 ID)`, `bender(1 ID)`, `brewery(1 ID)`, `canner(1 ID)`, `centrifuge(1 ID)`, `chemical_bath(1 ID)`, `chemical_reactor(1 ID)`, `circuit_assembler(1 ID)`, `coke_oven(1 ID)`, `combustion_generator(1 ID)`, `compressor(1 ID)`, `cracker(1 ID)`, `cutter(1 ID)`, `distillation_tower(1 ID)`, `distillery(1 ID)`, `dummy(1 ID)`, `electric_blast_furnace(1 ID)`, `electric_furnace(1 ID)`, `electrolyzer(1 ID)`, `electromagnetic_separator(1 ID)`, `extractor(1 ID)`, `extruder(1 ID)`, `fermenter(1 ID)`, `fluid_heater(1 ID)`, `fluid_solidifier(1 ID)`, `forge_hammer(1 ID)`, `forming_press(1 ID)`, `fusion_reactor(1 ID)`, `gas_collector(1 ID)`, `gas_turbine(1 ID)`, `implosion_compressor(1 ID)`, `large_boiler(1 ID)`, `large_chemical_reactor(1 ID)`, `laser_engraver(1 ID)`, `lathe(1 ID)`, `macerator(1 ID)`, `mixer(1 ID)`, `ore_washer(1 ID)`, `packer(1 ID)`, `plasma_generator(1 ID)`, `polarizer(1 ID)`, `primitive_blast_furnace(1 ID)`, `pyrolyse_oven(1 ID)`, `research_station(1 ID)`, `rock_breaker(1 ID)`, `scanner(1 ID)`, `shaped(3)`, `sifter(1 ID)`, `steam_boiler(1 ID)`, `steam_turbine(1 ID)`, `thermal_centrifuge(1 ID)`, `vacuum_freezer(1 ID)`, `wiremill(1 ID)` |
| create, create-diesel-generators, kubejs-create, kubejs-diesel-generators | `createdieselgenerators` | `basin_fermenting(4)`, `bulk_fermenting(4)`, `casting(4)`, `compression_molding(4)`, `distillation(4)`, `hammering(2)`, `wire_cutting(2)` |
| create, create-garnished, create-optical, garnished-kubejs, kubejs-create, opticaljs | `create` | `basin(4)`, `compacting(4)`, `conversion(4)`, `crushing(4)`, `cutting(4)`, `deploying(5)`, `emptying(4)`, `filling(4)`, `haunting(4)`, `item_application(5)`, `mechanical_crafting(3)`, `milling(4)`, `mixing(4)`, `pressing(4)`, `sandpaper_polishing(4)`, `sequenced_assembly(5)`, `splashing(4)` |
| create, create-garnished, create-optical, garnished-kubejs, kubejs-create, opticaljs | `garnished` | `black_dye_blowing(3)`, `blue_dye_blowing(3)`, `brown_dye_blowing(3)`, `cyan_dye_blowing(3)`, `freezing(3)`, `gray_dye_blowing(3)`, `green_dye_blowing(3)`, `light_blue_dye_blowing(3)`, `light_gray_dye_blowing(3)`, `lime_dye_blowing(3)`, `magenta_dye_blowing(3)`, `orange_dye_blowing(3)`, `pink_dye_blowing(3)`, `purple_dye_blowing(3)`, `red_dye_blowing(3)`, `white_dye_blowing(3)`, `yellow_dye_blowing(3)` |
| create, createjs | `create` | `basin(3)`, `compacting(3)`, `conversion(3)`, `crushing(3)`, `cutting(3)`, `deploying(3)`, `emptying(3)`, `filling(3)`, `haunting(3)`, `item_application(3)`, `mechanical_crafting(4)`, `milling(3)`, `mixing(3)`, `pressing(3)`, `sandpaper_polishing(3)`, `splashing(3)` |
| create-classic, create-heat-js, create-integration-classic, create-vintage-improvements, jei, mezz-config, vintage-kubejs | `vintageimprovements` | `auto_smithing(4)`, `auto_upgrade(4)`, `centrifugation(4)`, `coiling(4)`, `curving(5)`, `hammering(4)`, `laser_cutting(4)`, `leaves_vibrating(4)`, `polishing(5)`, `pressurizing(6)`, `turning(4)`, `vacuumizing(6)`, `vibrating(4)` |
| cucumber, cucumberjs, mantle, tconstructjs, tinkers-construct | `cucumber` | `shaped_no_mirror(3)`, `shaped_transfer_damage(3)` |
| cucumber, cucumberjs, mantle, tconstructjs, tinkers-construct | `tconstruct` | `alloy(3)`, `basin_duplication(3)`, `basin_filling(2)`, `casting_basin(6)`, `casting_basin_potion(4)`, `casting_table(6)`, `casting_table_potion(4)`, `melting(4)`, `melting_fuel(4)`, `molding_basin(3)`, `molding_table(3)`, `table_duplication(3)`, `table_filling(2)` |
| cucumber, extended-crafting, kubejs-extended-crafting, kubejs-natures-aura, natures-aura, patchouli | `extendedcrafting` | `combination(4)`, `compressor(5)`, `shaped_ender_crafter(3)`, `shaped_flux_crafter(4)`, `shaped_table(3)`, `shapeless_ender_crafter(2)`, `shapeless_flux_crafter(3)` |
| cucumber, extended-crafting, kubejs-extended-crafting, kubejs-natures-aura, natures-aura, patchouli | `naturesaura` | `altar(5)`, `animal_spawner(4)`, `offering(3)`, `tree_ritual(4)` |
| cucumber, kubejs-mystical-agriculture, mystical-agriculture | `mysticalagriculture` | `awakening(4)`, `enchanter(2)`, `infusion(3)`, `reprocessor(2)`, `soul_extraction(2)`, `soulium_spawner(2)` |
| curios, geckolib, goety, kubejs-goety | `goety` | `brazier(2)`, `brewing(2)`, `cauldron(2)`, `cursed_infuser_recipes(2)`, `pulverize(1)`, `ritual(3)`, `soul_absorber_recipes(1)` |
| curios, geckolib, irons-lib, irons-spells-n-spellbooks, isskjs, modonomicon, occultism, occultism-kubejs, playeranimator, smartbrainlib | `irons_spellbooks` | `alchemist_cauldron_brew(4)`, `alchemist_cauldron_empty(4)`, `alchemist_cauldron_fill(5)` |
| curios, geckolib, irons-lib, irons-spells-n-spellbooks, isskjs, modonomicon, occultism, occultism-kubejs, playeranimator, smartbrainlib | `occultism` | `crushing(5)`, `miner(2)`, `ritual(14)`, `spirit_fire(2)`, `spirit_trade(2)` |
| ex-deorum, geckolib, kubejs-ex-deorum, kubejs-sanity, sanity-descent-into-madness | `exdeorum` | `barrel_compost(2)`, `barrel_fluid_mixing(4)`, `barrel_fluid_transformation(6)`, `barrel_mixing(3)`, `compressed_hammer(3)`, `compressed_sieve(5)`, `crook(3)`, `crucible_heat_source(2)`, `hammer(3)`, `lava_crucible(2)`, `ore_chunk(2)`, `sieve(5)`, `water_crucible(2)` |
| forbidden-arcanus, forbidden-arcanus-js, valhelsia-core | `forbidden_arcanus` | `clibano_combustion(1)`, `combine_residues(3)`, `ritual(2)` |
| geckolib, infiniverse, kubejsminestuck, minestuck | `minestuck` | `combination(4)`, `grist_cost(3)`, `irradiating(4)`, `unavailable_grist_cost(2)`, `wildcard_grist_cost(3)` |
| immersiveengineering, kubejs-immersive-engineering-unofficial | `immersiveengineering` | `alloy(4)`, `arc_furnace(7)`, `blast_furnace(4)`, `blast_furnace_fuel(2)`, `blueprint(3)`, `bottling_machine(3)`, `coke_oven(4)`, `crusher(4)`, `fermenter(4)`, `fertilizer(2)`, `metal_press(4)`, `mixer(4)`, `refinery(1)`, `sawmill(5)`, `squeezer(1)`, `thermoelectric_source(2)`, `turn_and_copy(3)`, `windmill_biome(2)` |
| kaleidoscope-cookery, kubejs-kaleidoscope | `kaleidoscope_cookery` | `bamboo_tray(4)`, `chopping_board(4)`, `flex_pot(5)`, `flex_stockpot(10)`, `millstone(2)`, `pot(5)`, `steamer(3)`, `stockpot(10)` |
| kubejs-tfc, patchouli, terrafirmacraft | `kubejs_tfc` | `advanced_shaped_crafting(5)`, `advanced_shapeless_crafting(3)` |
| kubejs-tfc, patchouli, terrafirmacraft | `tfc` | `advanced_shaped_crafting(5)`, `advanced_shapeless_crafting(3)`, `alloy(2)`, `anvil(3)`, `barrel_instant(0)`, `barrel_instant_fluid(4)`, `barrel_sealed(1)`, `blast_furnace(3)`, `bloomery(4)`, `casting(4)`, `chisel(3)`, `collapse(1)`, `damage_inputs_shaped_crafting(1)`, `damage_inputs_shapeless_crafting(1)`, `extra_products_shaped_crafting(2)`, `extra_products_shapeless_crafting(2)`, `glassworking(3)`, `heating(2)`, `knapping(3)`, `landslide(1)`, `loom(4)`, `no_remainder_shaped_crafting(1)`, `no_remainder_shapeless_crafting(1)`, `pot(4)`, `pot_jam(6)`, `pot_soup(4)`, `quern(2)`, `scraping(5)`, `sewing(3)`, `welding(4)` |
| lychee, lycheejs, pmmo-js, project-mmo | `lychee` | `anvil_crafting(10)`, `block_clicking(7)`, `block_crushing(8)`, `block_exploding(6)`, `block_interacting(7)`, `dripstone_dripping(7)`, `item_burning(6)`, `item_exploding(6)`, `item_inside(8)`, `lightning_channeling(6)`, `random_block_ticking(6)` |
| tactical-js, tacz-js, tacz-lesraisins-tactical-equipements, timeless-and-classics-zero | `tacz` | `gun_smith_table_crafting(2)` |

## Argument examples

- Immersive Engineering accepted a fluid tag and quantity, such as `{ tag: "minecraft:water", amount: 250 }`, in the mixer and bottling machine.
- The refinery and squeezer accepted one object containing the recipe fields. This uses KubeJS deserialization. Positional calls did not pass, so the count of one refers only to the object form.
- Goety’s cursed infuser takes the result first and the ingredient second. The ritual takes a result, a ritual type and an ingredient list.
- TerraFirmaCraft’s instant barrel constructor took no arguments. The sealed barrel took the duration. The anvil took the result, input and rules. These calls only create recipe objects. Supply the necessary fields before loading the recipes.
- Forbidden Arcanus accepted `RitualResults.ofCreateItemResult(Item.of("minecraft:diamond_hoe"))` as the first ritual argument and the main ingredient as the second.
- The TaCZ result object accepted a resource ID string in `item`.
- Kaleidoscope Cookery accepted `drying` as the bamboo tray subtype with a duration of 1,800 ticks.
- Ex Deorum barrel fluid transformation accepted a list of byproducts with a block ID in `value` and a number in `weight`.
- Check the loaded mods before copying a Create call. In the two profiles listed here, pressing accepted three arguments in one and four in the other, including a heat requirement. The installed recipe schemas determine the available forms.
- Botania `brew` accepted the brew object from `Java.loadClass('vazkii.botania.common.brew.BotaniaBrews').absorption`. Passing the string `botania:absorption` failed the conversion.
- Ender IO `slicing` accepted an array of six input items. A single input failed the size check.
- Ender IO `fire_crafting` accepted `['minecraft:overworld']` for its dimensions.
- Botany Pots `crop` and `soil` accepted `{ block: 'minecraft:dirt' }` for the display. A bare block ID failed conversion.
- Create `sequenced_assembly` accepted an array containing a pressing recipe.
- The TerraFirmaCraft shaped and shapeless wrappers accepted a crafting recipe as their nested recipe argument.

## Issues

> The 58 GregTech machine constructors accepted a single recipe ID. Supplying all 12 fields listed by ProbeJS produced a missing-constructor error for each machine. The shaped recipe uses a separate three-argument form.
>
> The MachineryJS process constructor accepted a machine ID alone or a machine ID followed by a duration. Passing all 12 fields listed by ProbeJS produced a missing-constructor error.
