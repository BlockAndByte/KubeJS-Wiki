---
title: Understand attributes
topic_id: core.startup.attribute-reference
kind: reference
folders:
  - startup_scripts
section: Startup scripts
related:
  - core.startup.attribute-neutral
  - core.startup.attribute-positive
---

Attributes are values attached to living entities that help determine their behavior. Maximum health, movement speed and armor are examples. An entity has a base value, and modifiers can adjust the value used by the game.

This reference covers 80 entity attributes in the tested setup. Minecraft supplies 35, NeoForge adds 3 and six other mods add 42. An entity can use an attribute only when it has an instance of that attribute.

## Contents

- [Minecraft attributes](#vanilla-attributes) · [Entity categories](#entity-category-key) · [Increase classifications](#what-the-increase-classification-means)
- [NeoForge attributes](#neoforge-attributes)
- [Registering custom attributes with KubeJS](#registering-custom-attributes-with-kubejs)
- [Additional mod attributes](#additional-mod-attributes)
  - [Apothic Attributes](#apothic-attributes)
  - [Apothic Enchanting](#apothic-enchanting)
  - [FTB Ultimine](#ftb-ultimine)
  - [Iron’s Lib](#irons-lib)
  - [Neo Vitae](#neo-vitae)
  - [Thaumaturge](#thaumaturge)
- [Environment attributes](#environment-attributes) · [NeoForge](#neoforge-environment) · [Lithostitched](#lithostitched-environment)

## Vanilla attributes

The table lists all 35 `minecraft:` entries in the entity attribute registry for Minecraft Java Edition 26.1.2. It excludes attributes registered by NeoForge or other mods and excludes the separate environment attribute system.

**Value category** describes the registered value type. **Increase classification** is vanilla's positive, negative or neutral classification for styling a change. **Default entity categories** lists categories containing at least one vanilla entity whose default attribute supplier includes that attribute. It does not mean every entity in the category has it or that every entity uses it in gameplay.

| Attribute | Value category | Increase classification | Default entity categories |
| --- | --- | --- | --- |
| Armor `minecraft:armor` | Ranged number | Positive | All eight categories |
| Armor Toughness `minecraft:armor_toughness` | Ranged number | Positive | All eight categories |
| Attack Damage `minecraft:attack_damage` | Ranged number | Positive | Axolotls, Creature, Miscellaneous, Monster, Water creature |
| Attack Knockback `minecraft:attack_knockback` | Ranged number | Positive | All eight categories |
| Attack Speed `minecraft:attack_speed` | Ranged number | Positive | Player (Miscellaneous) |
| Block Break Speed `minecraft:block_break_speed` | Ranged number | Positive | Player (Miscellaneous) |
| Block Interaction Range `minecraft:block_interaction_range` | Ranged number | Positive | Player (Miscellaneous) |
| Burning Time `minecraft:burning_time` | Ranged number | Negative | All eight categories |
| Camera Distance `minecraft:camera_distance` | Ranged number | Positive | All eight categories |
| Entity Interaction Range `minecraft:entity_interaction_range` | Ranged number | Positive | All eight categories |
| Explosion Knockback Resistance `minecraft:explosion_knockback_resistance` | Ranged number | Positive | All eight categories |
| Fall Damage Multiplier `minecraft:fall_damage_multiplier` | Ranged number | Negative | All eight categories |
| Flying Speed `minecraft:flying_speed` | Ranged number | Positive | Creature, Monster |
| Mob Follow Range `minecraft:follow_range` | Ranged number | Positive | All eight categories |
| Gravity `minecraft:gravity` | Ranged number | Neutral | All eight categories |
| Jump Strength `minecraft:jump_strength` | Ranged number | Positive | All eight categories |
| Knockback Resistance `minecraft:knockback_resistance` | PercentageAttribute | Positive | All eight categories |
| Luck `minecraft:luck` | Ranged number | Positive | Player (Miscellaneous) |
| Max Absorption `minecraft:max_absorption` | Ranged number | Positive | All eight categories |
| Max Health `minecraft:max_health` | Ranged number | Positive | All eight categories |
| Mining Efficiency `minecraft:mining_efficiency` | Ranged number | Positive | Player (Miscellaneous) |
| Movement Efficiency `minecraft:movement_efficiency` | Ranged number | Positive | All eight categories |
| Speed `minecraft:movement_speed` | PercentageAttribute | Positive | All eight categories |
| Oxygen Bonus `minecraft:oxygen_bonus` | Ranged number | Positive | All eight categories |
| Safe Fall Distance `minecraft:safe_fall_distance` | Ranged number | Positive | All eight categories |
| Scale `minecraft:scale` | Ranged number | Neutral | All eight categories |
| Sneaking Speed `minecraft:sneaking_speed` | Ranged number | Positive | Player (Miscellaneous) |
| Zombie Reinforcements `minecraft:spawn_reinforcements` | Ranged number | Positive | Monster |
| Step Height `minecraft:step_height` | Ranged number | Positive | All eight categories |
| Submerged Mining Speed `minecraft:submerged_mining_speed` | Ranged number | Positive | Player (Miscellaneous) |
| Sweeping Damage Ratio `minecraft:sweeping_damage_ratio` | Ranged number | Positive | Player (Miscellaneous) |
| Mob Tempt Range `minecraft:tempt_range` | Ranged number | Positive | Axolotls, Creature, Monster, Water creature |
| Water Movement Efficiency `minecraft:water_movement_efficiency` | Ranged number | Positive | All eight categories |
| Waypoint Receive Range `minecraft:waypoint_receive_range` | Ranged number | Neutral | Player (Miscellaneous) |
| Waypoint Transmit Range `minecraft:waypoint_transmit_range` | Ranged number | Neutral | All eight categories |

### Entity category key

| Registry category | Table label |
| --- | --- |
| `ambient` | Ambient |
| `axolotls` | Axolotls |
| `creature` | Creature |
| `misc` | Miscellaneous |
| `monster` | Monster |
| `underground_water_creature` | Underground water creature |
| `water_ambient` | Water ambient |
| `water_creature` | Water creature |

Miscellaneous includes the player category. Rows marked Player list only the player in the checked default suppliers. All eight categories means that the registry check found at least one supporting vanilla entity in each category.

### What the increase classification means

Positive attributes style a positive change blue and a negative change red. Negative attributes reverse those colors. Neutral attributes use gray for both. This describes presentation rather than a rule that larger values always improve gameplay.

For custom attributes, see [positive](attribute-positive.md), [negative](attribute-negative.md) and [neutral](attribute-neutral.md) classification examples.

## NeoForge attributes

NeoForge adds three entity attributes. The defaults below are registry values. The player and cow columns show which entities had an attribute instance in the check.

| Attribute ID | Default | Range | Player | Cow |
|---|---:|---|---|---|
| `neoforge:creative_flight` | 0 | 0 or 1 | Yes | No |
| `neoforge:nametag_distance` | 32 | 0 to 32 | Yes | Yes |
| `neoforge:swim_speed` | 1 | 0 to 1024 | Yes | Yes |

- **Creative flight** allows a player to fly outside Creative mode. Use `ADD_VALUE` with 1 to grant flight or `ADD_MULTIPLIED_TOTAL` with −1 to suppress attribute-granted flight. A game mode can still grant flight independently.
- **Nametag distance** sets the nameplate distance limit in blocks. Other visibility rules still apply.
- **Swim speed** multiplies swimming speed in water. A value of 1 leaves the speed unchanged.

## Registering custom attributes with KubeJS

KubeJS adds no entity attributes by default. In a startup script, [register a player attribute](register-a-player-attribute.md) and choose which entities receive it. Use an [entity category](attribute-category.md) or a [filter](attribute-filter.md) to narrow the selection. A registered ID alone does not give every entity a value.

### Related tasks

- [Create a boolean attribute](attribute-boolean.md)
- [Create a ranged attribute](attribute-range.md)
- [Synchronize an attribute](attribute-sync.md)

## Additional mod attributes

Use the full ID, including the mod name. For example, `apothic_attributes:crit_damage` defaults to 1.5 and `irons_lib:crit_damage` defaults to 1.

**Default** and **Range** come from the registry. **Yes** means the test player or cow had the attribute and its value could be changed and restored. **No** means that entity had no instance of the attribute. These checks do not measure the effect on gameplay.

### Apothic Attributes

Version 3.1.0.

| Attribute ID | Default | Range | Player | Cow |
|---|---:|---|---|---|
| `apothic_attributes:armor_pierce` | 0 | 0 to 1000 | Yes | Yes |
| `apothic_attributes:armor_shred` | 0 | 0 to 2 | Yes | Yes |
| `apothic_attributes:arrow_damage` | 1 | 0 to 10 | Yes | Yes |
| `apothic_attributes:arrow_velocity` | 1 | 0 to 10 | Yes | Yes |
| `apothic_attributes:cold_damage` | 0 | 0 to 1000 | Yes | Yes |
| `apothic_attributes:cooldown_reduction` | 0 | -10 to 0.95 | Yes | Yes |
| `apothic_attributes:crit_chance` | 0.05 | 0 to 10 | Yes | Yes |
| `apothic_attributes:crit_damage` | 1.5 | 1 to 100 | Yes | Yes |
| `apothic_attributes:current_hp_damage` | 0 | 0 to 1 | Yes | Yes |
| `apothic_attributes:dodge_chance` | 0 | 0 to 1 | Yes | Yes |
| `apothic_attributes:draw_speed` | 1 | 0 to 4 | Yes | Yes |
| `apothic_attributes:elytra_flight` | 0 | 0 or 1 | Yes | Yes |
| `apothic_attributes:experience_gained` | 1 | 0 to 1000 | Yes | Yes |
| `apothic_attributes:fire_damage` | 0 | 0 to 1000 | Yes | Yes |
| `apothic_attributes:ghost_health` | 0 | 0 to 1000 | Yes | Yes |
| `apothic_attributes:healing_received` | 1 | 0 to 1000 | Yes | Yes |
| `apothic_attributes:life_steal` | 0 | 0 to 10 | Yes | Yes |
| `apothic_attributes:overheal` | 0 | 0 to 10 | Yes | Yes |
| `apothic_attributes:projectile_damage` | 1 | 0 to 10 | Yes | Yes |
| `apothic_attributes:prot_pierce` | 0 | 0 to 34 | Yes | Yes |
| `apothic_attributes:prot_shred` | 0 | 0 to 0.9 | Yes | Yes |

### Apothic Enchanting

Version 2.1.0.

| Attribute ID | Default | Range | Player | Cow |
|---|---:|---|---|---|
| `apothic_enchanting:max_eterna` | 100 | 0 to 100 | Yes | Yes |

### FTB Ultimine

Version 26.1.2.7. The range describes the values the attribute can store. Mining rules can impose additional limits.

| Attribute ID | Default | Range | Player | Cow |
|---|---:|---|---|---|
| `ftbultimine:cooldown_modifier` | 0 | Any finite double | Yes | No |
| `ftbultimine:exhaustion_modifier` | 0 | Any finite double | Yes | No |
| `ftbultimine:experience_modifier` | 0 | Any finite double | Yes | No |
| `ftbultimine:max_blocks_modifier` | 0 | Any finite double | Yes | No |

### Iron’s Lib

Version 2.5.0. Keep the `irons_lib:` prefix. Critical damage and dodge chance have different defaults in Apothic Attributes.

| Attribute ID | Default | Range | Player | Cow |
|---|---:|---|---|---|
| `irons_lib:armor_pierce` | 0 | 0 to 1024 | Yes | Yes |
| `irons_lib:arrow_damage` | 1 | 0 to 1024 | Yes | Yes |
| `irons_lib:crit_damage` | 1 | 0 to 1024 | Yes | Yes |
| `irons_lib:dodge_chance` | 1 | 0 to 1024 | Yes | Yes |
| `irons_lib:experience_gained` | 1 | 0 to 1024 | Yes | Yes |
| `irons_lib:healing_received` | 1 | 0 to 1024 | Yes | Yes |
| `irons_lib:mining_speed` | 1 | 0 to 1024 | Yes | Yes |
| `irons_lib:projectile_damage` | 1 | 0 to 1024 | Yes | Yes |

### Neo Vitae

Version 1.1.57. Keep the period in `neovitae:player.self_sacrifice_multiplier`. It is part of the ID.

| Attribute ID | Default | Range | Player | Cow |
|---|---:|---|---|---|
| `neovitae:blood_shield` | 0 | 0 to 100 | Yes | No |
| `neovitae:blood_siphon` | 0 | 0 to 1024 | Yes | No |
| `neovitae:bonus_sacrifice` | 0 | 0 to 1000 | Yes | No |
| `neovitae:bonus_self_sacrifice` | 0 | 0 to 1000 | Yes | No |
| `neovitae:bonus_spiritus` | 0 | 0 to 1000 | Yes | No |
| `neovitae:player.self_sacrifice_multiplier` | 1 | 0 to 100 | Yes | No |
| `neovitae:sigil_cost_reduction` | 0 | 0 to 100 | Yes | No |

### Thaumaturge

Version 1.1.0. The registered range for vis discount runs from 0 to 1.

| Attribute ID | Default | Range | Player | Cow |
|---|---:|---|---|---|
| `thaumaturge:vis_discount` | 0 | 0 to 1 | Yes | No |

## Environment attributes

These four IDs belong to the environment registry. They cannot be used as entity attributes. The registry check confirmed their presence. It did not test rendering or music playback.

### NeoForge environment

| Environment ID | Setting |
|---|---|
| `neoforge:custom_skybox` | Skybox |
| `neoforge:custom_clouds` | Clouds |
| `neoforge:custom_weather_effects` | Weather effects |

### Lithostitched environment

| Environment ID | Setting |
|---|---|
| `lithostitched:structure/reset_music` | Structure music reset in Lithostitched 1.8.1 |
