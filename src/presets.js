import { combineRgb } from '@companion-module/base'
import { widgetId, widgetName } from './widgets.js'

export function getPresets(widgets) {
	const presets = Object.fromEntries(
		widgets.map((_, index) => {
			const options = { widget: widgetId(index) }
			return [
				widgetId(index),
				{
					type: 'simple',
					name: widgetName(index),
					style: {
						text: widgetName(index),
						size: 'auto',
						color: combineRgb(255, 255, 255),
						bgcolor: combineRgb(0, 0, 0),
					},
					steps: [{ down: [{ actionId: 'button', options: { ...options, action: 'PRESS' } }], up: [] }],
					feedbacks: [{ feedbackId: 'button', options }],
				},
			]
		}),
	)
	return { structure: [{ id: 'buttons', name: 'Buttons', definitions: Object.keys(presets) }], presets }
}
