import { render, getWidget } from './settime.page.r.layout'
import { event } from '@zos/ui'

Page({
  onInit() {
    this.hours = 0
    this.minutes = 30
    render()
    this.initListeners()
  },

  initListeners() {

    getWidget('saveBtn').addEventListener(event.CLICK_UP, () => {
      // Aquí puedes guardar los valores si quieres que se reflejen al volver
      //console.log(`Guardado: ${this.hours}:${this.minutes}`)
      //startApp({ url: 'page/index/index.page' })
    })
    
  }
})
