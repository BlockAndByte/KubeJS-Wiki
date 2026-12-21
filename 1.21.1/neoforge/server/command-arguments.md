---
title: "Command argument types"
topic_id: core.server.command-arguments
kind: reference
folders:
  - server_scripts
---

Use `event.arguments` inside `ServerEvents.commandRegistry`. Pick the parser for the input you want to accept. For example, `event.arguments.INTEGER` reads a whole number. See [Read a whole number in a command](double-number.html) for a complete script.

| Parser | Example input | What you get |
| --- | --- | --- |
| `ANGLE` | `45` | An angle in degrees |
| `BLOCK_POS` | `1 60 2` | A block position |
| `BLOCK_POS_LOADED` | `~ ~ ~` | A position in a loaded chunk |
| `BLOCK_PREDICATE` | `minecraft:stone` | A test for a stone block |
| `BLOCK_STATE` | `minecraft:stone` | A stone block state input |
| `BOOLEAN` | `true` | True or false |
| `COLOR` | `red` | Red chat formatting |
| `COLUMN_POS` | `1 3` | An X and Z block column |
| `COMPONENT` | `"ok"` | A text component |
| `DIMENSION` | `minecraft:overworld` | The Overworld level |
| `DOUBLE` | `2.25` | A double-precision number |
| `ENTITIES` | &#64;a | A collection of entities |
| `ENTITY` | &#64;p | One entity |
| `ENTITY_ANCHOR` | `eyes` | The eye anchor |
| `FLOAT` | `1.5` | A single-precision number |
| `FLOAT_RANGE` | `1.5..3` | A decimal range |
| `GAME_PROFILE` | &#64;a | Player profiles |
| `GREEDY_STRING` | `pick up` | The rest of the command |
| `INTEGER` | `-8` | A signed whole number |
| `INT_RANGE` | `2..5` | An inclusive integer range |
| `ITEM_PREDICATE` | `minecraft:stick` | A test that matches sticks |
| `ITEM_SLOT` | `hotbar.2` | Hotbar index 2 |
| `ITEM_STACK` | `minecraft:stick` | An input for creating a stick stack |
| `LONG` | `90000` | A long integer |
| `MESSAGE` | `hello world` | A message |
| `NBT_COMPOUND` | `{n:3}` | A compound with integer n |
| `NBT_PATH` | `a.b` | The path to b inside a |
| `NBT_TAG` | `5` | An integer tag |
| `OBJECTIVE` | `audit` | An existing scoreboard objective named audit |
| `PARTICLE` | `minecraft:flame` | Flame particle options |
| `PLAYER` | &#64;p | The nearest player |
| `PLAYERS` | &#64;a | A collection of players |
| `RESOURCE_LOCATION` | `minecraft:diamond` | A namespaced ID |
| `ROTATION` | `45 30` | Yaw 45 and pitch 30 |
| `STRING` | `"two words"` | A string with the quotes removed |
| `SWIZZLE` | `xz` | The X and Z axes |
| `TIME` | `2s` | 40 ticks |
| `UUID` | `00000000-0000-0000-0000-000000000001` | A UUID |
| `VEC2` | `1 3` | An X and Z pair (1, 3) |
| `VEC2_CENTERED` | `1 3` | An X and Z pair (1.5, 3.5) |
| `VEC3` | `1 2 3` | Coordinates (1, 2, 3) |
| `VEC3_CENTERED` | `1 2 3` | Coordinates (1.5, 2, 3.5) |
| `WORD` | `sample` | One word |

## Issues

> On build 381, `ArgumentTypeWrappers.byName('brigadier:integer')` and `ArgumentTypeWrappers.printAll()` both fail while building the argument cache. Use named constants such as `event.arguments.INTEGER` instead.
