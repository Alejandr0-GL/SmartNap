import { createWidget, widget, prop, align } from '@zos/ui'

export const render = () => {

  console.log("Render ejecutado");
  
  // createWidget(widget.FILL_RECT, {
  //   x: 0, y: 0, w: 480, h: 480, color: 0x000088
  // });

  createWidget(widget.TEXT, {
    x: 0,
    y: 30,
    w: 192,
    h: 30,
    text_size: 22,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: 'Smart Nap'
  })


};
