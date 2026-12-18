---
title: Understand vanilla attributes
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

An attribute must be present on an entity for its attribute instance to be available. Registering a new attribute and attaching it to entity types are separate steps. Start with [creating an attribute](register-a-player-attribute.md), [attaching by category](attribute-category.md), or [selecting entity types](attribute-filter.md).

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

## Entity category key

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

## What the increase classification means

Positive attributes style a positive change blue and a negative change red. Negative attributes reverse those colors. Neutral attributes use gray for both. This describes presentation rather than a rule that larger values always improve gameplay.

For custom attributes, see [positive](attribute-positive.md), [negative](attribute-negative.md) and [neutral](attribute-neutral.md) classification examples.

## Related tasks

- [Create a boolean attribute](attribute-boolean.md)
- [Create a ranged attribute](attribute-range.md)
- [Synchronize an attribute](attribute-sync.md)
