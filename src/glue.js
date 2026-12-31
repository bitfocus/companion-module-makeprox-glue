import { InstanceStatus } from '@companion-module/base'
import { io } from 'socket.io-client'

const PORT = 49013

export class Glue {
	/** @type {{ label?: string, context?: string, color?: string }[]} */
	widgets = []
	#socket
	#events

	/**
	 * @param {{ host: string }} options
	 * @param {{ onStatus: Function, onWidgets: Function, onLog: Function }} events
	 */
	constructor({ host }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of Glue')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#socket = io(`http://${host}:${PORT}`)
		this.#socket.on('connect', () => events.onStatus(InstanceStatus.Ok))
		this.#socket.on('disconnect', () => events.onStatus(InstanceStatus.Disconnected))
		this.#socket.on('connect_error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
		this.#socket.on('widgetState', (widgets) => {
			this.widgets = Array.isArray(widgets) ? widgets : []
			events.onWidgets()
		})
	}

	destroy() {
		this.#socket?.close()
	}

	/** @param {'PRESS' | 'RELEASE' | 'TOGGLE'} action */
	trigger(index, action) {
		if (!this.#socket?.connected) {
			this.#events.onLog('warn', 'Not connected to Glue, so the button was not triggered')
			return
		}
		this.#socket.emit('widgetState', index, action)
	}
}
