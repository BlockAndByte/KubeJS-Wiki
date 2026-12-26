---
title: "Register multiple language entries"
topic_id: core.client.language-map
kind: guide
folders:
  - client_scripts
examples:
  - core.client.language-map.example1
---

Save this in `kubejs/client_scripts/language-map.js`. Restart Minecraft.

## Syntax

`event.addAll(addAll)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `addAll` | `{'audit.one':'First','audit.two':'Second'}` | Translation keys paired with their displayed text. |

`event.addAll(namespace, map)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `namespace` | `'kubejs'` | Namespace that owns the entry. |
| `map` | `{'audit.three':'Third'}` | Translation keys paired with their localized text. |

`event.addAll(namespace, map)` imports translations for a namespace. The first call demonstrates the form with only a map.

## Example

```javascript
// Use the English locale and its language event.
ClientEvents.lang('en_us',event=>{
	// Register two keys with their display text.
	event.addAll({'audit.one':'First','audit.two':'Second'})
	// Pass the namespace followed by the map of keys and text.
	event.addAll('kubejs',{'audit.three':'Third'})
})
```

## What it does

The client resolved all three keys. The first call supplies a map and the second includes an explicit namespace. The key for the diamond hoe retained `minecraft`, `en_us` and `item.minecraft.diamond_hoe`. Constructing another key with the same parts retrieved the same text.
