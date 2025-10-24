import { render, getWidget } from './index.page.r.layout'
import { event } from '@zos/ui'
import { createSensor, id } from '@zos/sensor'
import { showToast} from '@zos/app'
import { start } from '@zos/app-service'
import { push } from '@zos/router'


Page({
  onInit() {
    console.log('Smart Nap iniciada 💤')
    this.hours = 0
    this.minutes = 30
    this.asleep = false
    render() // dibuja el layout
    this.initListeners()
  },

  initListeners() {

    getWidget('hourDurationValue').addEventListener(event.CLICK_UP, () => {
      console.log('click en hora');
      push({ url: 'page/settime/settime.page' })
      
    })

    getWidget('minutesDurationValue').addEventListener(event.CLICK_UP, () => {
      push({ url: 'page/settime/settime.page' })
    })

    getWidget('startBtn').addEventListener(event.CLICK_UP, () => {
      showToast('Detección iniciada...')
      this.monitorSleep()
    })
  },

  monitorSleep() {
    const hr = createSensor(id.HEART)
    const accel = createSensor(id.ACCEL)
    let lastMove = Date.now()
    let baseRate = null
    let asleep = false

    accel.addEventListener('change', (data) => {
      if (Math.abs(data.x) > 0.1 || Math.abs(data.y) > 0.1 || Math.abs(data.z) > 0.1) {
        lastMove = Date.now()
      }
    })

    hr.addEventListener('change', (rate) => {
      if (!baseRate) baseRate = rate
      const still = Date.now() - lastMove
      if (!asleep && still > 5 * 60 * 1000 && rate < baseRate * 0.9) {
        asleep = true
        hr.stop()
        accel.stop()
        this.onSleepDetected()
      }
    })

    hr.start()
    accel.start()
  },

  onSleepDetected() {
    const durationMs = this.duration * 60 * 1000
    showToast('Dormido detectado, alarma ajustada!')
    setTimeout(() => {
      startApp({ url: 'pages/alarm/alarm', param: 'wake' })
    }, durationMs)
  }
})
