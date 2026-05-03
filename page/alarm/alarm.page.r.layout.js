import { createWidget, widget, align } from '@zos/ui'

const widgets = {}

const SCREEN_W = 480
const SCREEN_H = 480

export const render = ({ timeText = '00:00' } = {}) => {
  createWidget(widget.TEXT, {
    x: 140,
    y: 120,
    w: 200,
    h: 56,
    text: '¡Hora de despertar!',
    color: 0xffffff,
    text_size: 22,
    align_h: align.CENTER_H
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

  widgets.stopBtn = createWidget(widget.BUTTON, {
    x: 140,
    y: 320,
    w: 200,
    h: 56,
    radius: 28,
    text: 'Detener',
    color: 0xFFFFFF,
    text_size: 24,
    normal_color: 0x333333,
    press_color: 0x1E1E1E
  })
}

export const getWidget = (name) => widgets[name]
