import { render, getWidget } from './settime.page.r.layout'
import { event } from '@zos/ui'
import { getSelectedTime } from './settime.page.r.layout'
import { push } from '@zos/router'
import { log } from '@zos/utils'

Page({
  onInit(params) {
    
    let parsedParams = null
    
    if (typeof params === 'string') {
      try {
        parsedParams = JSON.parse(params)
      } catch (error) {
        console.log('Error al parsear params')
      }
    } else {
      parsedParams = params
    }
    if (parsedParams) {
      selectedHour = parsedParams.hour
      selectedMinute = parsedParams.minute
    } else {
      selectedHour = '00'
      selectedMinute = '00'
    }
    
    render()
    this.initListeners()
  },

  initListeners() {

    getWidget('saveBtn').addEventListener(event.CLICK_UP, () => {

      // Aquí puedes guardar los valores si quieres que se reflejen al volver
      const selectedTime = getSelectedTime()
      push({
        url: 'page/index/index.page',
        params: JSON.stringify({ hour: selectedTime.hour, minute: selectedTime.minute })
      })
    })
    
  }
})
