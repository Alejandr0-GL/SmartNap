import { createWidget, widget, align, prop } from '@zos/ui'
import { push } from '@zos/router'

const widgets = {}

const SCREEN_W = 480
const SCREEN_H = 480

export const render = () => {
  createWidget(widget.FILL_RECT, { x: 0, y: 0, w: SCREEN_W, h: SCREEN_H, color: 0x000000 })

  // TIME PICKER
  widgets.timePicker = createWidget(widget.TIME_PICKER, {
    type: 0,
    style: 1,
    title: 'Tiempo',
    initHour: selectedHour,
    initMin: selectedMinute,
    font_size: 45,
    select_font_size: 48,
    picker_cb: (picker, event_type, column, value_index) => {
      if (event_type === 1) {
        if (column === 0) {
          selectedHour = value_index.toString().padStart(2, '0')
        }
        if (column === 1) {
          selectedMinute = value_index.toString().padStart(2, '0')
        }
      }
      if (event_type === 2) {
        console.log(`Hora confirmada: ${selectedHour}, Minuto confirmado: ${selectedMinute}`)
        push({
          url: 'page/index/index.page',
          params: JSON.stringify({ hour: selectedHour, minute: selectedMinute })
        })
      }
    }

  })

}

//Exporta el tiempo para que settime.page.js pueda acceder a él y enviarlo de vuelta a index.page.js
export const getSelectedTime = () => {
  return { hour: selectedHour, minute: selectedMinute }
}

export const getWidget = (name) => widgets[name]
