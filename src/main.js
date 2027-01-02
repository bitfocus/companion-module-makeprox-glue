import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { getFeedbacks } from './feedbacks.js'
import { Glue } from './glue.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class GlueInstance extends InstanceBase {
	/** @type {Glue | undefined} */
	device
	#shownWidgets

	async init(config) {
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.device = new Glue(
			{ host: config.host },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onWidgets: () => this.#update(),
				onLog: (level, message) => this.log(level, message),
			},
		)
		this.#update()
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}

	#update() {
		const { widgets } = this.device
		// Colors change all the time, but only labels show up in the definitions
		const shown = JSON.stringify(widgets.map(({ label, context }) => [label, context]))
		if (shown !== this.#shownWidgets) {
			this.#shownWidgets = shown
			this.setActionDefinitions(getActions(this, widgets))
			this.setFeedbackDefinitions(getFeedbacks(this, widgets))
			const { structure, presets } = getPresets(widgets)
			this.setPresetDefinitions(structure, presets)
		}
		this.checkFeedbacks('button')
	}
}
