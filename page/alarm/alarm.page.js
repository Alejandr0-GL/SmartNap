import { render, getWidget } from './alarm.page.r.layout'
import { back } from '@zos/router'
import { event } from '@zos/ui'
import { Time } from '@zos/sensor'
import { Vibrator, VIBRATOR_SCENE_TIMER } from '@zos/sensor'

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

    const time = new Time()
    const hour = parsedParams?.hour ?? time.getHours().toString().padStart(2, '0')
    const minute = parsedParams?.minute ?? time.getMinutes().toString().padStart(2, '0')
    render({ timeText: `${hour}:${minute}` })

    //render()
    const vibrator = new Vibrator()
    vibrator.setMode(VIBRATOR_SCENE_TIMER)
    vibrator.start()

    const stopBtn = getWidget('stopBtn')
    if (!stopBtn) return

    stopBtn.addEventListener(event.CLICK_UP, () => {
      vibrator.stop()
      back()
    })
  }
})
