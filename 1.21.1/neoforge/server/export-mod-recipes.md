---
title: "Export recipes from any mod as JSON"
topic_id: core.server.export-mod-recipes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.export-mod-recipes.example1
---

Use `/exportrecipes thaumaturge` to save one JSON file per available recipe. Replace `thaumaturge` with another recipe namespace, or press **Tab** after `/exportrecipes ` to see the available choices. The command uses core KubeJS on Minecraft 1.21.1 NeoForge.

## Install and run

1. Save the example as `kubejs/server_scripts/export-recipes.js` on the server or in your singleplayer instance. Remove any older automatic export script first.
2. Run `/reload` with command permissions. This refreshes the recipe list without writing files.
3. Type `/exportrecipes` followed by a space and press **Tab**. Enter a prefix such as `th` to narrow the list.
4. Run the command with one namespace. It requires permission level 2. The message reports files written, loaded recipes with no event JSON, and failed writes.

For example, `thaumaturge:crucible/alumentum` becomes `kubejs/export/thaumaturge/crucible/alumentum.json` on the machine running the server. A recipe named `kubejs:custom_brick` belongs to `kubejs` even if it produces a Minecraft brick.

## Repeating an export

**Treat the output as generated files.** Before writing the next batch, the command deletes files recorded in `kubejs/export_manifests/<modid>.json` and removes empty subfolders and the empty mod folder. It then recreates the output as needed. Changes to tracked files will be lost.

The first run cannot identify files from an older script. Move the old folder aside if you want a clean start. Files outside the recorded list stay in place unless they share a new recipe’s path. Keep the manifest with the export and do not edit it. If a write fails, fix the reported problem and run the command again.

## Syntax

`event.commands.argument(name, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'modid'` | Name used to retrieve the chosen namespace. |
| `type` | `word.create(event)` | Accept one unquoted word. |

`mod.suggests(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(context, builder) => { ... }` | Suggest each matching namespace once when at least one loaded recipe has event JSON. |

`event.forEachRecipe(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{}` | Collect recipe definitions across namespaces. |
| `callback` | `recipe => { ... }` | Index each available JSON object by its full recipe ID in memory. |

`JsonIO.write(file, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `file` | `folder + '/' + path + '.json'` | Destination within the selected namespace. |
| `data` | `exportRecipeJson[name + ':' + path]` | Recipe JSON to save. The cleanup calls use `null` to delete a tracked file or an empty directory. |

## Example

```javascript
// KubeJS 1.21.1 NeoForge. Save in kubejs/server_scripts/export-recipes.js.
let exportRecipeJson = {}

ServerEvents.recipes(event => {
  exportRecipeJson = {}
  // Keep the event JSON in memory. Some loaded recipes have no JSON here.
  event.forEachRecipe({}, recipe => {
    try {
      let id = String(recipe.id)
      let data = recipe.json
      if (data != null) exportRecipeJson[id] = data
    } catch (error) {
      console.warn('Recipe unavailable for export: ' + error)
    }
  })
})

ServerEvents.commandRegistry(event => {
  let commands = event.commands
  let word = event.arguments.WORD
  let root = commands.literal('exportrecipes')
  root.requires(source => source.hasPermission(2))

  // Only suggest namespaces with at least one loaded, exportable recipe.
  let mod = commands.argument('modid', word.create(event))
  mod.suggests((context, builder) => {
    if (!context.source.hasPermission(2)) return builder.buildFuture()
    let prefix = String(builder.getRemaining())
    let seen = {}
    context.source.server.recipeManager.getRecipes().forEach(holder => {
      let id = String(holder.id())
      if (exportRecipeJson[id] == null) return
      let name = id.split(':')[0]
      if (name.startsWith(prefix) && !seen['$' + name]) {
        seen['$' + name] = true
        builder.suggest(name)
      }
    })
    return builder.buildFuture()
  })

  mod.executes(context => {
    let source = context.source
    // Read the requested namespace, then match it against loaded recipe IDs.
    let name = String(word.getResult(context, 'modid'))
    if (!/^[a-z0-9_-][a-z0-9_.-]*$/.test(name) || name.endsWith('.')) return 0
    let folder = 'kubejs/export/' + name
    let manifest = 'kubejs/export_manifests/' + name + '.json'
    let paths = []
    let missing = 0
    let failed = 0

    let safePath = path => typeof path === 'string' && path.split('/').every(part =>
      /^[a-z0-9_.-]+$/.test(part) && !part.endsWith('.')
    )

    source.server.recipeManager.getRecipes().forEach(holder => {
      let id = String(holder.id())
      if (!id.startsWith(name + ':')) return
      let path = id.slice(name.length + 1)
      if (exportRecipeJson[id] == null) missing++
      else if (!safePath(path)) failed++
      else paths.push(path)
    })

    if (!paths.length) {
      source.sendFailure(Text.of('No exportable recipes for ' + name + '. Use Tab to list namespaces.'))
      return 0
    }

    // Delete only paths recorded by a previous export of this namespace.
    try {
      let previous = JsonIO.readJson(manifest)
      if (previous != null) {
        let old = JSON.parse(String(previous))
        if (old.namespace !== name || !Array.isArray(old.paths) || !old.paths.every(safePath)) {
          source.sendFailure(Text.of('Invalid export manifest. Check ' + manifest))
          return 0
        }
        let dirs = {}
        old.paths.forEach(path => {
          // A null value removes the old JSON file.
          JsonIO.write(folder + '/' + path + '.json', null)
          let parts = path.split('/')
          while (parts.length > 1) {
            parts.pop()
            dirs[folder + '/' + parts.join('/')] = true
          }
        })
        let ordered = Object.keys(dirs).sort((a, b) => b.length - a.length)
        ordered.push(folder)
        ordered.forEach(dir => {
          try {
            // Only empty directories can be removed.
            JsonIO.write(dir, null)
          } catch (error) {
            console.info('Kept nonempty or inaccessible directory ' + dir)
          }
        })
      }
      // Record the new paths outside the folder of recipe files.
      JsonIO.write(manifest, { namespace: name, paths: paths })
    } catch (error) {
      source.sendFailure(Text.of('Export preparation failed: ' + error))
      return 0
    }

    let written = 0
    paths.forEach(path => {
      try {
        // Write each file independently so a failed recipe does not stop the batch.
        JsonIO.write(folder + '/' + path + '.json', exportRecipeJson[name + ':' + path])
        written++
      } catch (error) {
        failed++
        console.warn('Could not export ' + name + ':' + path + ' (' + error + ')')
      }
    })
    let message = 'Wrote ' + written + ' to ' + folder + ' | No JSON ' + missing + ' | Failed ' + failed
    // Report the result to the caller without broadcasting it.
    source.sendSystemMessage(Text.of(message))
    return written
  })
  event.register(root.then(mod))
})
```

## What it does

The recipe event keeps JSON in memory for the command. Tab completion and execution compare that index with the server’s current recipe IDs. Only running the command writes files. A large export can briefly delay the server.

A mod can generate recipes in code. Some of these still reach the recipe event with JSON. Others appear later and count toward **No JSON**. A namespace with no exportable definitions stays out of the suggestions. Entries that exist only in a recipe viewer or a mod’s private system are outside the server recipe list.

## Test results

With KubeJS 2101.7.2-build.381 and Thaumaturge 1.1.1, the command wrote 632 Thaumaturge files without a KubeJS addon. The repeat test removed a stale nested file, preserved an unrelated file and left another namespace untouched.

In a separate pack with Ender IO 8.2.15-beta, the recipe event supplied 1,244 Ender IO definitions. The server also loaded 129 generated smelting recipes without event JSON. Counts vary with the mods and data packs installed.
