---
title: Organize data and tags
topic_id: tasks.organize-data-and-tags
kind: directory
directory: true
---

## Colors

- [Build an RGBA color](../server/text-color.md)
- [Format an RGBA value](../server/text-rgba.md)
- [Read a color by name](../server/text-color-map.md)
- [Read a packed RGB value](../server/text-format-get-rgb.md)
- [Read a signed ARGB value](../server/text-format-get-argb.md)
- [Read Minecraft text colors](../server/text-colors.md)
- [Read the firework color value](../server/text-format-firework.md)

## Data generation

- [Generate a loot table](../server/generate-a-loot-table.md)
- [Generate a recipe from data](../server/generate-a-recipe-from-data.md)
- [Generate an advancement](../server/generate-an-advancement.md)
- [Register a configured feature](../server/register-a-configured-feature.md)

## Data helpers

- [Build a list and a map](../server/util-list.md)
- [Clear a counting map](../server/util-reset.md)
- [Convert JSON through Java objects and NBT](../server/convert-json-java-nbt.md)
- [Count items by name](../server/util-count.md)

## Data maps

- [Inspect a data map value](../server/data-item.md)
- [Inspect data map entries](../server/data-map.md)
- [Look up a data map by ID](../server/data-types.md)
- [Read a composting chance](../server/data-compost.md)
- [Set a biome villager type](../server/set-a-biome-villager-type.md)
- [Set a copper oxidation target](../server/set-a-copper-oxidation-target.md)
- [Set a copper waxing target](../server/set-a-copper-waxing-target.md)
- [Set a dungeon spawner weight](../server/set-dungeon-spawner-weight.md)
- [Set a parrot imitation](../server/set-a-parrot-imitation.md)
- [Set a raid hero gift](../server/set-a-raid-hero-gift.md)
- [Set a vibration frequency](../server/set-a-vibration-frequency.md)

## Edit tags

- [Add blocks to a tag](../server/add-block-tag-entries.md)
- [Add items to a tag](../server/add-item-tag-entries.md)
- [Call removeAll from a tag event](../server/guide-collections-clear-event.md)
- [Call removeAll on a tag wrapper](../server/guide-collections-clear-wrapper.md)
- [Remove an item from a tag](../server/remove-item-tag-entry.md)
- [Remove one entry from a tag](../server/guide-collections-clear-remove.md)
- [Replace a tag after adding an entry](../server/guide-collections-clear-replace.md)

## Identifiers

- [Apply the KubeJS namespace](../server/util-id-kube.md)
- [Build a resource path](../server/util-id-resource.md)
- [Check an identifier type](../server/util-id-key.md)
- [Choose a default namespace with a flag](../server/util-id-default-flag.md)
- [Create a KubeJS identifier](../server/util-id-kjs.md)
- [Create a Minecraft identifier](../server/util-id-mc.md)
- [Encode an identifier for a URL](../server/util-id-url.md)
- [Expand an unqualified identifier](../server/util-id-default.md)
- [Read an identifier from a string reader](../server/util-id-reader.md)
- [Read an identifier namespace](../server/util-id-namespace.md)
- [Read an identifier path](../server/util-id-path.md)
- [Read and format a UUID](../server/util-uuid.md)
- [Shorten a KubeJS identifier](../server/util-id-short.md)
- [Shorten a Minecraft identifier](../server/util-id-reduce.md)
- [Validate an identifier](../server/util-id-valid.md)

## JSON helpers

- [Build JSON values](../server/json-build.md)
- [Compare JSON hashes](../server/json-hash.md)
- [Copy a JSON object](../server/json-copy.md)
- [Read a JSON number](../server/json-number.md)
- [Read JSON text](../server/json-parse.md)
- [Write and read a temporary JSON file](../server/temporary-json-file.md)

## Jukebox songs

- [Check jukebox duration and comparator limits](../server/validate-song-data.md)
- [Choose a jukebox sound](../server/reg-song-sound.md)
- [Set a jukebox comparator signal](../server/reg-song-signal.md)
- [Set a jukebox song description](../server/reg-song-description.md)
- [Set a jukebox song length](../server/reg-song-duration.md)

## NBT

- [Build a compound tag](../server/nbt-compound.md)
- [Build a list tag](../server/nbt-list.md)
- [Convert a tag to a value](../server/nbt-convert.md)
- [Create decimal tags](../server/nbt-decimals.md)
- [Create integer tags](../server/nbt-integers.md)
- [Quote strings for text NBT](../server/guide-quotes-id.md)

## Painting variants

- [Check painting size limits](../server/validate-painting-size.md)
- [Reuse a vanilla painting asset](../server/reg-painting-asset.md)
- [Set a painting author](../server/reg-painting-author.md)
- [Set a painting title](../server/reg-painting-title.md)
- [Set painting dimensions](../server/reg-painting-size.md)

## Persistent data

- [Check persistent data after a restart](../planned/server-restart-data.md)
- [Read persistent entity data](../server/entity-persistent.md)

## Registries

- [Access the registry condition context](../server/guide-access-context.md)
- [Check if a registry map is a copy](../server/inspect-registry-copy.md)
- [Check membership in an item tag](../server/reg-tag.md)
- [Check whether the block registry has entries](../server/guide-access-blocks.md)
- [Check whether the item registry has entries](../server/guide-access-items.md)
- [Compare tag loading with tag membership](../server/guide-access-planks.md)
- [Compare two ways to find the block registry](../server/guide-access-registry.md)
- [Count available registries](../server/guide-access-list.md)
- [Count registered items](../server/reg-size.md)
- [Find a sound by ID](../server/util-registry.md)
- [Get the underlying registry access](../server/guide-access-access.md)
- [Inspect the fallback registry key](../server/reg-key.md)
- [Locate the item stack parsing cache](../server/guide-access-cache.md)
- [Look up a registered block](../server/block-lookup.md)
- [Look up the item registry by key](../server/guide-access-lookup.md)
- [Read a tag’s values and keys](../server/reg-values.md)
- [Read registry access](../server/reg-access.md)
- [Read the generic damage source ID](../server/guide-access-damage.md)
- [Read the registry behind a tag](../server/reg-holders.md)
- [Resolve an item registry entry](../server/reg-entry.md)
- [Sample entries from a tag](../server/reg-sample.md)
- [Select an item with a seed](../server/reg-random.md)
- [Wrap the item registry by ID](../server/guide-access-wrapper.md)

## Strings

- [Check numeric parsing](../server/string-check.md)
- [Check regular expression flags](../server/guide-patterns-flag-i.md)
- [Convert a pattern back to a string](../server/guide-patterns-roundtrip.md)
- [Format an item name](../server/string-case.md)
- [Match a string pattern](../server/util-regex.md)
- [Match a string without regard to case](../server/guide-patterns-match.md)
- [Normalize event names](../server/string-event.md)
- [Parse a regular expression](../server/guide-patterns-parse-simple.md)
- [Parse numbers with a fallback](../server/string-number.md)
- [Read a pattern with a missing delimiter](../server/guide-patterns-unfinished-pattern.md)
- [Read regular expression flag masks](../server/guide-patterns-mask-im.md)

## Tag helpers

- [Check for registry elements during tag loading](../server/guide-collections-tag-count.md)
- [Check tag membership for an oak log](../server/guide-collections-holder-block-positive.md)
- [Check tag membership for oak planks](../server/guide-collections-holder-item-positive.md)
- [Check tag membership for water](../server/guide-collections-holder-fluid-positive.md)
- [Create a biome tag key](../server/tag-key-biome.md)
- [Create a block tag key](../server/tag-key-block.md)
- [Create a fluid tag key](../server/tag-key-fluid.md)
- [Create a mob type tag key](../server/tag-key-entitytype.md)
- [Create an item tag key](../server/tag-key-item.md)
- [Get the event that owns a tag wrapper](../server/guide-collections-tag-event.md)
- [Look up an element ID during tag loading](../server/guide-collections-tag-stick.md)
- [Read a tag wrapper’s identifier](../server/guide-collections-tag-id.md)
- [Read tag keys for an oak log](../server/guide-collections-holder-block-keys.md)
- [Read tag keys for oak planks](../server/guide-collections-holder-item-keys.md)
- [Read tag keys for water](../server/guide-collections-holder-fluid-keys.md)
- [Read tags by block](../server/tag-stream-byblock.md)
- [Read tags by block state](../server/tag-stream-byblockstate.md)
- [Read tags by entity](../server/tag-stream-byentity.md)
- [Read tags by entity type](../server/tag-stream-byentitytype.md)
- [Read tags by fluid](../server/tag-stream-byfluid.md)
- [Read tags by item](../server/tag-stream-byitem.md)
- [Read tags by item stack](../server/tag-stream-byitemstack.md)

## Text components

- [Add a web link](../server/text-click-link.md)
- [Add hover text](../server/text-hover.md)
- [Attach a command to text](../server/text-click-run.md)
- [Build action labels](../server/text-icons-actions.md)
- [Build arithmetic labels](../server/text-icons-arithmetic.md)
- [Build component labels](../server/text-icons-components.md)
- [Build dynamic text components](../server/text-special.md)
- [Build information and warning messages](../server/text-warn.md)
- [Build resource labels](../server/text-icons-types.md)
- [Build status labels](../server/text-icons-status.md)
- [Clear a text color](../server/text-clear-color.md)
- [Create a file click event](../server/text-click-file.md)
- [Create item lore](../server/text-lore.md)
- [Create plain text](../server/text-literal.md)
- [Format text from a tag](../server/text-tag.md)
- [Insert a small space](../server/text-icons-space.md)
- [Inspect styled text and siblings](../server/text-structure.md)
- [Join text components](../server/text-join.md)
- [Link to a book page](../server/text-click-page.md)
- [Read nested text components](../server/iterate-text-components.md)
- [Resolve a translation with translatable](../server/text-translatable.md)
- [Resolve a translation with translate](../server/text-translate.md)
- [Select an icon from a boolean](../server/text-icons-boolean.md)
- [Set a clipboard action](../server/text-click-copy.md)
- [Set a font](../server/text-font.md)
- [Set shift-click insertion text](../server/text-insertion.md)
- [Suggest a command](../server/text-click-suggest.md)
- [Toggle bold text](../server/text-bold.md)
- [Toggle italic text](../server/text-italic.md)
- [Toggle obfuscated text](../server/text-obfuscated.md)
- [Toggle strikethrough text](../server/text-strikethrough.md)
- [Toggle underlined text](../server/text-underlined.md)
- [Walk a sequence of components](../server/text-iterate.md)
