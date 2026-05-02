import { push } from '@zos/router'
import { createWidget, widget, align } from '@zos/ui'

const widgets = {}
let selectedHour = '00'
let selectedMinute = '00'

const SCREEN_W = 480
const SCREEN_H = 480

const hoursData = new Array(24).fill(0).map((d, index) => index.toString().padStart(2, '0'))
const minutesData = new Array(60).fill(0).map((d, index) => index.toString().padStart(2, '0'))

const clampIndex = (value, max) => {
  const num = Number.parseInt(value, 10)
  if (Number.isNaN(num)) return 0
  return Math.max(0, Math.min(max, num))
}

export const render = () => {
  createWidget(widget.FILL_RECT, { x: 0, y: 0, w: SCREEN_W, h: SCREEN_H, color: 0x000000 })

  // PICKER (nativo) para horas y minutos sin AM/PM
  widgets.timePicker = createWidget(widget.WIDGET_PICKER, {
    title: 'Tiempo',
    subtitle: '',
    nb_of_columns: 2,
    single_wide: true,
    init_col_index: 0,
    data_config: [
      {
        data_array: hoursData,
        init_val_index: clampIndex(selectedHour, 23),
        unit: 'h',
        support_loop: true,
        font_size: 24,
        select_font_size: 48,
        connector_font_size: 18,
        unit_font_size: 18,
        col_width: 90
      },
      {
        data_array: minutesData,
        init_val_index: clampIndex(selectedMinute, 59),
        unit: 'm',
        support_loop: true,
        font_size: 24,
        select_font_size: 48,
        connector_font_size: 18,
        unit_font_size: 18,
        col_width: 90
      }
    ],
    picker_cb: (picker, event_type, column_index, select_index) => {
      if (event_type === 1) {
        if (column_index === 0) {
          selectedHour = hoursData[select_index] || '00'
        }
        if (column_index === 1) {
          selectedMinute = minutesData[select_index] || '00'
        }
      }
      if (event_type === 2) {
        push({
          url: 'page/index/index.page',
          params: JSON.stringify({ hour: selectedHour, minute: selectedMinute })
        })
        console.log(`Hora confirmada: ${selectedHour}, Minuto confirmado: ${selectedMinute}`)
      }
    }
  })

}

//Exporta el tiempo para que settime.page.js pueda acceder a él y enviarlo de vuelta a index.page.js
export const getSelectedTime = () => {
  return { hour: selectedHour, minute: selectedMinute }
}

export const setSelectedTime = ({ hour, minute }) => {
  selectedHour = (hour ?? '00').toString().padStart(2, '0')
  selectedMinute = (minute ?? '00').toString().padStart(2, '0')
}

export const getWidget = (name) => widgets[name]
