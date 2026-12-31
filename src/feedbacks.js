import { widgetIndex, widgetOption } from './widgets.js'

export function getFeedbacks(instance, widgets) {
	return {
		button: {
			type: 'advanced',
			name: 'Button Feedback',
			description: 'Shows the label and color of a widget',
			affectedProperties: ['text', 'bgcolor'],
			options: [widgetOption(widgets)],
			callback: ({ options }) => {
				const widget = instance.device?.widgets[widgetIndex(options.widget)]
				if (!widget) return {}
				return {
					bgcolor: parseInt((widget.color || '#000000').replace('#', ''), 16),
					text: widget.label,
				}
			},
		},
	}
}
