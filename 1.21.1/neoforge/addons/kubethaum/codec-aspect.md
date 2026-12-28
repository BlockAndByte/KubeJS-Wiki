---
title: "Change an aspect field before registration"
topic_id: addon.kubethaum.codec-aspect
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.codec-aspect.example1
---

Open a disposable world with a new aspect ID. The example tests registration and does not supply a custom texture or translations. This example uses the server registry event for data-driven aspects.

Save this in `kubejs/server_scripts/codec-aspect.js`. Open a test world to load it. Check `logs/kubejs/server.log` for both colors.

## Syntax

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'thaumaturge:aspect'` | Registry receiving the new aspect. |
| `callback` | `event => { ... }` | Receives the registry event. |

`event.create(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'kubejs:mist'` | ID of the new aspect. |

`entry.json(fields)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fields` | `{ tag: 'mist', color: 65535, chat_color: 'b' }` | Fields of the aspect definition. |

`entry.merge(fields)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fields` | `{ color: 3368601 }` | Fields of the aspect definition. |

## Example

```javascript
// Register a new Thaumaturge aspect.
ServerEvents.registry('thaumaturge:aspect', event => {
  let entry = event.create('kubejs:mist')
  entry.json({ tag: 'mist', color: 65535, chat_color: 'b' })
  console.info('Original color ' + entry.json().get('color'))
  entry.merge({ color: 3368601 })
  console.info('Updated color ' + entry.json().get('color'))
})
```

## What it does

The initial JSON contained color 65535. Merging changed it to 3368601 while preserving the tag and chat color. The test also checked the decoded aspect in the server registry. Calling `entry.json()` without arguments reads the current definition. Passing a JSON object sets the definition.
