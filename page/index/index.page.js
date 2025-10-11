import { getWidget } from '@zos/ui'
import { createSensor, id, event } from '@zos/sensor'
import { showToast, startApp, vibrate } from '@zos/app'
import { render } from './index.page.r.layout'

Page({
  onInit() {
    console.log("Smart nap iniciada");
    render()
  }

})
