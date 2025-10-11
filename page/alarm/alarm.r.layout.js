import { createWidget, widget, align } from '@zos/ui'

export const render = () => {
  createWidget(widget.TEXT, {
    x: 0,
    y: 80,
    w: 192,
    h: 50,
    text: '¡Hora de despertar!',
    color: 0xffffff,
    text_size: 22,
    align_h: align.CENTER_H
  })

  createWidget(widget.BUTTON, {
    id: 'stopBtn',
    x: 46,
    y: 150,
    w: 100,
    h: 40,
    radius: 20,
    text: 'Detener',
    color: 0xff0000,
    text_size: 20
  })
}
