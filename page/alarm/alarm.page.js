import { getWidget } from '@zos/ui'
import { vibrate, stopVibrate, goBack } from '@zos/app'
import { event } from '@zos/sensor'

Page({
  onInit() {
    render()
    vibrate()
    getWidget('stopBtn').addEventListener(event.CLICK_UP, () => {
      stopVibrate()
      goBack()
    })
  }
})
