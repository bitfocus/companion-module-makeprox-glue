export const widgetId = (index) => `widget-${index}`
export const widgetIndex = (id) => parseInt(String(id).replace('widget-', ''))
export const widgetName = (index) => `Widget ${Math.floor(index / 4) + 1}.${(index % 4) + 1}`

export const widgetOption = (widgets) => ({
	type: 'dropdown',
	id: 'widget',
	label: 'Widget',
	default: widgetId(0),
	choices: widgets.map(({ label, context }, index) => ({
		id: widgetId(index),
		label: `${widgetName(index)}: ${label || 'n/a'} (${context || 'n/a'})`,
	})),
})
