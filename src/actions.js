import { widgetIndex, widgetOption } from './widgets.js'

export function getActions(instance, widgets) {
	return {
		button: {
			name: 'Trigger Button',
			options: [
				widgetOption(widgets),
				{
					type: 'dropdown',
					id: 'action',
					label: 'Action',
					default: 'TOGGLE',
					choices: [
						{ id: 'PRESS', label: 'Press' },
						{ id: 'RELEASE', label: 'Release' },
						{ id: 'TOGGLE', label: 'Toggle (Press and Release)' },
					],
				},
			],
			callback: ({ options }) => instance.device?.trigger(widgetIndex(options.widget), options.action),
		},
	}
}
