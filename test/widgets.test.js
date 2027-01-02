import assert from 'node:assert/strict'
import { test } from 'node:test'
import { widgetId, widgetIndex, widgetName, widgetOption } from '../src/widgets.js'

test('widgets are numbered per group of four', () => {
	assert.equal(widgetName(5), 'Widget 2.2')
	assert.equal(widgetIndex(widgetId(5)), 5)
	const { choices } = widgetOption([{ label: 'Play', context: 'Deck' }, {}])
	assert.deepEqual(choices, [
		{ id: 'widget-0', label: 'Widget 1.1: Play (Deck)' },
		{ id: 'widget-1', label: 'Widget 1.2: n/a (n/a)' },
	])
})
