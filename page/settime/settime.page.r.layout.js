import { createWidget, widget, align } from '@zos/ui'

const widgets = {}

const data_array_hours = [
    {text: '00'},
    {text: '01'},
    {text: '02'},
    {text: '03'}
]

const data_array_minutes = []

for (let i = 0; i < 60; i++) {
    data_array_minutes.push({ text: i.toString().padStart(2, '0') })
}

export const render = () => {
  createWidget(widget.FILL_RECT, { x: 0, y: 0, w: 480, h: 480, color: 0x000000 })

  createWidget(widget.TEXT, {
    x: 0, y: 50, w: 480, h: 40,
    text_size: 26, color: 0xffffff, align_h: align.CENTER_H,
    text: 'Ajustar tiempo'
  })

  // Horas
  createWidget(widget.TEXT, {
    x: 60, y: 120, w: 160, h: 40,
    text_size: 22, color: 0xffffff, align_h: align.CENTER_H,
    text: 'Horas'
  })

  

  // Minutos
  createWidget(widget.TEXT, {
    x: 260, y: 120, w: 160, h: 40,
    text_size: 22, color: 0xffffff, align_h: align.CENTER_H,
    text: 'Minutos'
  })

  // Slider de Horas
  widgets.hourCycle = createWidget(widget.CYCLE_IMAGE_TEXT_LIST, {
    x: 90,
    y: 190,
    w: 100,
    h: 100,
    
    item_height: 100,
    item_bg_color: 0x222222,
    
    data_array: data_array_hours,
    data_size: 4,
    
    item_text_color: 0xffffff,
    item_text_x: 0,
    item_text_y: 0,
    item_text_size: 60,

    // -----------------------------------------------------
    // 3. Evento de Selección
    // -----------------------------------------------------
    item_click_func: (list, index) => {
        // En un CYCLE_LIST, el index es 0-23
        const selectedHour = index.toString().padStart(2, '0');
        console.log(`Hora seleccionada: ${selectedHour}`);
    }
  });

  createWidget(widget.TEXT, {
    x: 230,
    y: 192,
    w: 20,
    h: 100,
    text_size: 60,
    align_h: align.CENTER_H,
    color: 0xffffff,
    text: ':'
  })

   // Slider de Minutos

  widgets.hourCycle = createWidget(widget.CYCLE_IMAGE_TEXT_LIST, {
      
    id: 'hours',
    x: 290,
    y: 190,
    w: 100,
    h: 100,
    
    item_height: 100,
    item_bg_color: 0x222222,
    
    data_array: data_array_minutes,
    data_size: 60,
    
    item_text_color: 0xffffff,
    item_text_x: 0,
    item_text_y: 0,
    item_text_size: 60,

    // -----------------------------------------------------
    // 3. Evento de Selección
    // -----------------------------------------------------
    item_click_func: (list, index) => {
        // En un CYCLE_LIST, el index es 0-23
        this.hours = index.toString().padStart(2, '0');
        console.log(`Hora seleccionada: ${this.hours}`);
    }
  });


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
    color: 0xffffff
  })

  widgets.cruz = createWidget(widget.FILL_RECT, {
    x: 339,
    y: 0,
    w: 1,
    h: 480,
    text_size: 2,
    align_h: align.CENTER_H,
    color: 0xffffff
  })

  widgets.cruz = createWidget(widget.FILL_RECT, {
    x: 240,
    y: 0,
    w: 1,
    h: 480,
    text_size: 2,
    align_h: align.CENTER_H,
    color: 0xffffff
  })
  





  widgets.saveBtn = createWidget(widget.BUTTON, {
    x: 141,
    y: 360,
    w: 198,
    h: 50,
    radius: 25,
    text: 'Guardar', color: 0x00ff00, text_size: 24,
    on_click: () => {
      const selectedHour = widgets.hourSlider.getSelectedIndex()
      const selectedMinute = widgets.minuteSlider.getSelectedIndex()
      console.log(`Hora guardada: ${selectedHour}, Minuto guardado: ${selectedMinute}`)
    }
  })
}

const highlightSelected = (slider, index) => {
  slider.setItemStyle(index, { text_size: 26, color: 0xffffff }) // Resalta el seleccionado
  for (let i = 0; i < slider.getItemCount(); i++) {
    if (i !== index) {
      slider.setItemStyle(i, { text_size: 22, color: 0x00ffff }) // Restaura los demás
    }
  }
}

export const getWidget = (name) => widgets[name]
