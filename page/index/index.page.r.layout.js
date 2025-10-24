import { back } from '@zos/router'
import { createWidget, widget, align, prop } from '@zos/ui'

const widgets = {}

export const render = () => {
  console.log('Render ejecutado ✅')

  createWidget(widget.FILL_RECT, {
    x: 0,
    y: 0,
    w: 480,
    h: 480,
    color: 0x000000 // fondo oscuro negro
  })

  createWidget(widget.TEXT, {
    x: 0,
    y: 70,
    w: 480,
    h: 40,
    text_size: 26,
    color: 0xffffff,
    align_h: align.CENTER_H,
    text: 'Siesta Inteligente'
  })

  createWidget(widget.TEXT, {
    x: 0,
    y: 140,
    w: 480,
    h: 30,
    text_size: 20,
    color: 0xcccccc,
    align_h: align.CENTER_H,
    text: 'Tiempo:'
  })

  widgets.hourDurationValue = createWidget(widget.TEXT, {
    x: 130,
    y: 197,
    w: 100,
    h: 100,
    text_size: 60,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: '00'
  })
  widgets.separator = createWidget(widget.TEXT, {
    x: 230,
    y: 191,
    w: 20,
    h: 100,
    text_size: 60,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: ':'
  })

    widgets.minutesDurationValue = createWidget(widget.TEXT, {
    x: 250,
    y: 197,
    w: 100,
    h: 100,
    text_size: 60,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: '30'
  })

  widgets.cruz = createWidget(widget.FILL_RECT, {
    x: 240,
    y: 0,
    w: 1,
    h: 480,
    text_size: 2,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: '30'
  })

  widgets.cruz = createWidget(widget.FILL_RECT, {
    x: 0,
    y: 240,
    w: 480,
    h: 1,
    text_size: 2,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: '30'
  })

  widgets.cruz = createWidget(widget.FILL_RECT, {
    x: 140,
    y: 0,
    w: 1,
    h: 480,
    text_size: 2,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: '30'
  })

    widgets.cruz = createWidget(widget.FILL_RECT, {
    x: 339,
    y: 0,
    w: 1,
    h: 480,
    text_size: 2,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: '30'
  })



  // widgets.hourClickArea = createWidget(widget.BUTTON, {
  //   x: 90, y: 190, w: 100, h: 100,
  //   text: '',
  //   normal_color: 0x000000,
  //   press_color: 0x000000
  // })

  //  widgets.minuteClickArea = createWidget(widget.BUTTON, {
  //   x: 260, y: 190, w: 100, h: 100,
  //   text: '',
  //   normal_color: 0x000000,
  //   press_color: 0x000000
  // })
  widgets.startBtn = createWidget(widget.BUTTON, {
    x: 141,
    y: 360,
    w: 198,
    h: 50,
    radius: 25,
    text: 'Iniciar',
    color: 0x00ff00,
    text_size: 24
  })
}

export const getWidget = (name) => widgets[name]
