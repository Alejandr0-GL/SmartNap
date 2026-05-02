import { render, getWidget, setSelectedTime } from './settime.page.r.layout'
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
      setSelectedTime({ hour: parsedParams.hour, minute: parsedParams.minute })
    } else {
      setSelectedTime({ hour: '00', minute: '00' })
    }
    
    render()
    this.initListeners()
  },

  initListeners() {

    const saveBtn = getWidget('saveBtn')
    if (!saveBtn) return

    saveBtn.addEventListener(event.CLICK_UP, () => {

      // Aquí puedes guardar los valores si quieres que se reflejen al volver
      const selectedTime = getSelectedTime()
      
      push({
        url: 'page/index/index.page',
        params: JSON.stringify({ hour: selectedTime.hour, minute: selectedTime.minute })
      })
    })
    
  }
})
