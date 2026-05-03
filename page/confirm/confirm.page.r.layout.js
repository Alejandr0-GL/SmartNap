import { createWidget, widget, align } from '@zos/ui'

const widgets = {}

const SCREEN_W = 480
const SCREEN_H = 480

export const render = ({ timeText = '00:00', alarmIdText = '' } = {}) => {
  createWidget(widget.FILL_RECT, { x: 0, y: 0, w: SCREEN_W, h: SCREEN_H, color: 0x000000 })

  createWidget(widget.TEXT, {
    x: 0,
    y: 70,
    w: SCREEN_W,
    h: 40,
    text_size: 26,
    color: 0xffffff,
    align_h: align.CENTER_H,
    text: 'Alarma programada'
  })

  widgets.timeValue = createWidget(widget.TEXT, {
    x: 0,
    y: 160,
    w: SCREEN_W,
    h: 80,
    text_size: 64,
    color: 0xffffff,
    align_h: align.CENTER_H,
    text: timeText
  })

  if (alarmIdText) {
    widgets.alarmId = createWidget(widget.TEXT, {
      x: 0,
      y: 250,
      w: SCREEN_W,
      h: 30,
      text_size: 18,
      color: 0x999999,
      align_h: align.CENTER_H,
      text: alarmIdText
    })
  }

  widgets.okBtn = createWidget(widget.BUTTON, {
    x: 140,
    y: 360,
    w: 200,
    h: 56,
    radius: 28,
    text: 'Confirmar',
    color: 0xFFFFFF,
    text_size: 24,
    normal_color: 0x333333,
    press_color: 0x1E1E1E
  })
}

export const getWidget = (name) => widgets[name]
