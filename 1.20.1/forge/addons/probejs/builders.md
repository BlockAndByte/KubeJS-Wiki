---
title: "Registry builder types"
topic_id: addon.probejs.builders
kind: reference
addon_id: probejs
section: Addons
---

Requires [ProbeJS 7.0.0](https://modrinth.com/mod/probejs/version/oiljyqSe).

## What it does

Look up a registry ID to see which builder the game returned. A successful lookup tells you which object you can configure. Check its behavior separately after registration.

## Builder types checked at startup

These calls returned the declared builder class and tracked the requested ID. The checks stopped before registering finished game objects. Dependencies are included in each mod list.

| Loaded mods | Registry | Type arguments |
| --- | --- | --- |
| advancementjs, better-advancements-api, chatjs, eventjs, kubejs-additions, kubejs-eyejs, lootjs, moreeventsjs, morejs | `item` | `eyejs:structure_eye` |
| ae2, applied-kubejs, custommeteorjs, farmers-delight, guideme, kubejs-delight | `block` | `farmersdelight:feast`, `farmersdelight:pie` |
| ae2, applied-kubejs, custommeteorjs, farmers-delight, guideme, kubejs-delight | `item` | `farmersdelight:knife` |
| alchemistry, alchemylib, chemlib, kubejs-alchemistry-chemlib | `item` | `chemlib:compound`, `chemlib:element` |
| alloy-smelter, alloy-smelter-js | `alloy_smelter_js:alloy_smelter` | `basic` |
| alloy-smelter, alloy-smelter-js | `block` | `forge_controller` |
| alloy-smelter, alloy-smelter-js | `kubejs:alloy_smelter` | `basic` |
| animationjs, botania, curios, kubejs-botania, lios-player-animator-api, patchouli, playeranimator | `botania:brews` | `basic` |
| animationjs, botania, curios, kubejs-botania, lios-player-animator-api, patchouli, playeranimator | `item` | `botania:rune` |
| apocalypselib, custom-rarity, entityjs, geckojs, geckolib, hpslib, machineryjs, merchantjs, rangedjs | `block` | `animatable`, `machineryjs:controller`, `machineryjs:energy_input_port`, `machineryjs:energy_output_port`, `machineryjs:fluid_input_port`, `machineryjs:fluid_output_port`, `machineryjs:item_input_port`, `machineryjs:item_output_port` |
| apocalypselib, custom-rarity, entityjs, geckojs, geckolib, hpslib, machineryjs, merchantjs, rangedjs | `entity_type` | `entityjs:animal`, `entityjs:arrow`, `entityjs:geckolib_projectile`, `entityjs:living`, `entityjs:mob`, `entityjs:nonliving`, `entityjs:projectile`, `entityjs:tamable`, `entityjs:watercreature`, `minecraft:allay`, `minecraft:axolotl`, `minecraft:bat`, `minecraft:bee`, `minecraft:blaze`, `minecraft:boat`, `minecraft:camel`, `minecraft:cat`, `minecraft:chicken`, `minecraft:cow`, `minecraft:creeper`, `minecraft:dolphin`, `minecraft:donkey`, `minecraft:enderman`, `minecraft:evoker`, `minecraft:eye_of_ender`, `minecraft:ghast`, `minecraft:goat`, `minecraft:guardian`, `minecraft:horse`, `minecraft:illusioner`, `minecraft:iron_golem`, `minecraft:panda`, `minecraft:parrot`, `minecraft:piglin`, `minecraft:skeleton`, `minecraft:slime`, `minecraft:trident`, `minecraft:wither`, `minecraft:wolf`, `minecraft:zombie` |
| apocalypselib, custom-rarity, entityjs, geckojs, geckolib, hpslib, machineryjs, merchantjs, rangedjs | `item` | `anim_axe`, `anim_boots`, `anim_chestplate`, `anim_helmet`, `anim_hoe`, `anim_leggings`, `anim_pickaxe`, `anim_shield`, `anim_sword`, `animatable`, `bow`, `crossbow` |
| ars-nouveau, arsjs, curios, geckolib, patchouli | `item` | `ars_nouveau:boots`, `ars_nouveau:caster_item`, `ars_nouveau:chestplate`, `ars_nouveau:helmet`, `ars_nouveau:leggings`, `ars_nouveau:spell_book` |
| athena-ctm, ender-io-custom-capacitors, enderio, kubejs-enderio | `item` | `custom_capacitors:capacitor` |
| auratip, guijs, keybindjs, keyboardjs, kubejs_structure_preview, modifyjs, oelib, pops, render-js, tooltipjs | `item` | `mjs_item`, `render_axe`, `render_basic`, `render_boots`, `render_chestplate`, `render_helmet`, `render_hoe`, `render_leggings`, `render_music_disc`, `render_pickaxe`, `render_shears`, `render_shovel`, `render_sword` |
| classjs, configjs, enchantjs, filesjs, javascriptjs, kube-utils, kubejs-csv, netjs-kubejs-addon, randomjs | `block` | `super_block` |
| cofh-core, kubejs-thermal, kubejs-thermal-augments, thermal-expansion, thermal-foundation | `item` | `thermal:area_radius_augment`, `thermal:dynamo_fuel_augment`, `thermal:dynamo_output_augment`, `thermal:fluid_tank_augment`, `thermal:machine_catalyst_augment`, `thermal:machine_efficiency_augment`, `thermal:machine_output_augment`, `thermal:machine_speed_augment`, `thermal:potion_amplifier_augment`, `thermal:potion_duration_augment`, `thermal:rf_coil_augment`, `thermal:rf_coil_storage_augment`, `thermal:rf_coil_xfer_augment`, `thermal:upgrade_augment`, `thermal_augment` |
| configuration, gregtechceu-modern, kubejs-gt-dynamic-render, ldlib, more-gt-material-flags | `block` | `gtceu:active`, `gtceu:coil` |
| connector, forgified-fabric-api, revelationary, revelationaryjs | `block` | `cloaked` |
| connector, forgified-fabric-api, revelationary, revelationaryjs | `item` | `cloaked` |
| create, create-diesel-generators, kubejs-create, kubejs-diesel-generators | `item` | `cdg:hammer`, `cdg:wire_cutter`, `create:sandpaper`, `create:sequenced_assembly` |
| create, create-garnished, create-optical, garnished-kubejs, kubejs-create, opticaljs | `item` | `garnished:hatchet` |
| create, createjs | `item` | `create:package` |
| create-classic, create-heat-js, create-integration-classic, create-vintage-improvements, jei, mezz-config, vintage-kubejs | `item` | `vintageimprovements:spring` |
| cucumber, cucumberjs, mantle, tconstructjs, tinkers-construct | `item` | `fishingrod`, `horsearmor`, `paxel`, `scythe`, `sickle`, `wateringcan` |
| cucumber, extended-crafting, kubejs-extended-crafting, kubejs-natures-aura, natures-aura, patchouli | `item` | `naturesaura:aura_cache`, `naturesaura:structure_finder` |
| curios, geckolib, goety, kubejs-goety | `item` | `goety_research_scroll` |
| curios, geckolib, irons-lib, irons-spells-n-spellbooks, isskjs, modonomicon, occultism, occultism-kubejs, playeranimator, smartbrainlib | `attribute` | `irons_spells_js:spell`, `spell` |
| curios, geckolib, irons-lib, irons-spells-n-spellbooks, isskjs, modonomicon, occultism, occultism-kubejs, playeranimator, smartbrainlib | `irons_spellbooks:schools` | `basic` |
| curios, geckolib, irons-lib, irons-spells-n-spellbooks, isskjs, modonomicon, occultism, occultism-kubejs, playeranimator, smartbrainlib | `irons_spellbooks:spells` | `basic` |
| curios, geckolib, irons-lib, irons-spells-n-spellbooks, isskjs, modonomicon, occultism, occultism-kubejs, playeranimator, smartbrainlib | `item` | `irons_spells_js:magic_sword`, `irons_spells_js:spellbook`, `irons_spells_js:staff`, `magic_sword`, `occultism:ritual_dummy`, `spellbook`, `staff` |
| curios, kubejs-curios, mantle, mantlejs | `item` | `mantle:book` |
| ex-deorum, geckolib, kubejs-ex-deorum, kubejs-sanity, sanity-descent-into-madness | `item` | `exdeorum:compressed_hammer`, `exdeorum:hammer`, `exdeorum:mesh`, `exdeorum:ore_chunk`, `sanity_boots`, `sanity_chestplate`, `sanity_helmet`, `sanity_leggings`, `sanity_source` |
| geckolib, infiniverse, kubejsminestuck, minestuck | `minestuck:grist` | `basic` |
| kaleidoscope-cookery, kubejs-kaleidoscope | `item` | `kaleidoscope_cookery:kitchen_shovel`, `kaleidoscope_cookery:knife`, `kaleidoscope_cookery:sickle` |
| kubejs-tfc, patchouli, terrafirmacraft | `block` | `tfc:anvil`, `tfc:aqueduct`, `tfc:axle`, `tfc:crop`, `tfc:dirt`, `tfc:double_crop`, `tfc:encased_axle`, `tfc:flooded_crop`, `tfc:ground_cover`, `tfc:lamp`, `tfc:leaves`, `tfc:log`, `tfc:loose_rock`, `tfc:moss_growing_block`, `tfc:moss_growing_slab`, `tfc:moss_growing_stair`, `tfc:moss_growing_wall`, `tfc:moss_spreading_block`, `tfc:moss_spreading_stair`, `tfc:moss_spreading_wall`, `tfc:pickable_crop`, `tfc:raw_rock`, `tfc:rock_spike`, `tfc:sapling`, `tfc:spreading_berry_bush`, `tfc:spreading_crop`, `tfc:stationary_berry_bush`, `tfc:support`, `tfc:thin_spike`, `tfc:torch`, `tfc:wild_crop` |
| kubejs-tfc, patchouli, terrafirmacraft | `fluid` | `tfc:spring` |
| kubejs-tfc, patchouli, terrafirmacraft | `item` | `tfc:chisel`, `tfc:fishing_rod`, `tfc:fluid_container`, `tfc:glass_bottle`, `tfc:glassworking`, `tfc:glassworking_tool`, `tfc:hammer`, `tfc:hoe`, `tfc:jar`, `tfc:javelin`, `tfc:jug`, `tfc:mace`, `tfc:mold`, `tfc:propick`, `tfc:scythe`, `tfc:tool`, `tfc:windmill_blade` |
| tactical-js, tacz-js, tacz-lesraisins-tactical-equipements, timeless-and-classics-zero | `item` | `tacz_gun` |

## Issues

> For `tfc:moss_spreading_slab`, ProbeJS listed `MossSpreadingSlabBuilder`. The startup call returned `MossGrowingSlabBlockBuilder`. The table excludes this mismatch.
