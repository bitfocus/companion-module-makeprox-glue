export function getConfigFields() {
	return [
		{
			type: 'static-text',
			id: 'info',
			label: 'Information',
			width: 12,
			value:
				'This connection triggers functions in Glue. To control Companion from Glue, use the "Companion Satellite" feature of Glue instead.',
		},
		{ type: 'textinput', id: 'host', label: 'Address of Glue', width: 6, minLength: 1 },
	]
}
