---
title: "Register a TerraFirmaCraft climate model"
topic_id: addon.kubejs-tfc.register-a-terrafirmacraft-climate-model
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.register-a-terrafirmacraft-climate-model.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_register-a-terrafirmacraft-climate-model.js`. Restart Minecraft.

## Syntax

`event.create(id).averageTemperature(callback).instantaneousTemperature(callback).averageRainfall(callback).instantaneousRainfall(callback).baseGroundwater(callback).rainVariance(callback).rainIntensity(callback).thunder(callback).fog(callback).calendarFog(callback).wind(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:temperate'` | Registry name for the new entry. |
| `averageTemperature.callback` | `() => { … }` | Supplies the average temperature at the queried location. |
| `instantaneousTemperature.callback` | `() => { … }` | Supplies the temperature at the requested time. |
| `averageRainfall.callback` | `() => { … }` | Supplies the average rainfall at the queried location. |
| `instantaneousRainfall.callback` | `() => { … }` | Supplies the rainfall at the requested time. |
| `baseGroundwater.callback` | `() => { … }` | Determines the baseline groundwater supply. |
| `rainVariance.callback` | `() => { … }` | Determines how rainfall varies from its baseline. |
| `rainIntensity.callback` | `() => { … }` | Supplies the strength of the rain. |
| `thunder.callback` | `() => { … }` | Supplies the thunder setting for the current conditions. |
| `fog.callback` | `() => { … }` | Determines the fog for the current conditions. |
| `calendarFog.callback` | `() => { … }` | Computes fog using the calendar. |
| `wind.callback` | `(model, level, pos, tick, days, wind) => { … }` | Supplies wind conditions. |

`averageTemperature` and `averageRainfall` set baseline values. The instantaneous callbacks supply the current values. The model must also be selected for a dimension.

## Example

```javascript
// Register a climate model with fixed temperature and rainfall.
StartupEvents.registry('tfc:climate_model', event => {
	event.create('kubejs:temperate')
		.averageTemperature(() => 18)
		.instantaneousTemperature(() => 22)
		.averageRainfall(() => 120)
		.instantaneousRainfall(() => 150)
		.baseGroundwater(() => 30)
		.rainVariance(() => 0.5)
		.rainIntensity(() => 0.5)
		.thunder(() => false)
		.fog(() => 0.25)
		.calendarFog(() => 0.25)
		// Receive the model, level, position, calendar tick, month length and wind factory.
		.wind((model, level, pos, tick, days, wind) => {
			// Supply the horizontal X and Z components.
			return wind.blow(0.5, 0.25)
		})
})
```

## What it does

The model returned average temperature 18 and instantaneous temperature 22. Base groundwater 30 plus rainfall gave average groundwater 150 and instantaneous groundwater 180.
