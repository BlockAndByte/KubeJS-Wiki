---
title: Check the active Matter Cannon schema
topic_id: addon.schema-js.schemajs-owner
kind: guide
addon_id: schema-js
folders:
  - server_scripts
examples:
  - addon.schema-js.schemajs-owner.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Identify the AE2 Matter Cannon schema when more than one integration is present.

## Syntax

Read the schema from the `ae2` namespace and compare it directly with `MatterCannonAmmoJS.SCHEMA`. Namespace alone does not identify the provider.

## Example

```javascript
// Inspect the recipe schema selected at recipe load.
ServerEvents.recipes(event => {
	// Look up the registered Matter Cannon type.
	const cannon = event.recipeSchemaStorage.namespaces.get('ae2').get('matter_cannon')
	// Load the corresponding SchemaJS definition.
	const definition = Java.loadClass('com.benbenlaw.schemajs.kubejs.ae2.MatterCannonAmmoJS').SCHEMA
	console.info('SchemaJS Matter Cannon ' + (cannon.schema === definition))
})
```

## What it does

The example logs `SchemaJS Matter Cannon true` with the tested mod set.

## Active schemas

The registered AE2 Matter Cannon definition matched the schema supplied by SchemaJS in the tested installation. A matching namespace alone does not establish which integration supplied a recipe.
