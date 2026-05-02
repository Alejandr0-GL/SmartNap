import { render, getWidget } from './confirm.page.r.layout'
import { event } from '@zos/ui'
import { back } from '@zos/router'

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

    const hour = parsedParams?.hour ?? '00'
    const minute = parsedParams?.minute ?? '00'
    const alarmIdText = parsedParams?.alarmId != null ? `Id: ${parsedParams.alarmId}` : ''

    render({ timeText: `${hour}:${minute}`, alarmIdText })

    const okBtn = getWidget('okBtn')
    if (okBtn) {
      okBtn.addEventListener(event.CLICK_UP, () => {
        back()
      })
    }
  }
})
