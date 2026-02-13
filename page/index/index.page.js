import { render, getWidget } from './index.page.r.layout'
import { event, prop } from '@zos/ui'
import { createSensor, id } from '@zos/sensor'
import { showToast} from '@zos/app'
import { push } from '@zos/router'

import { getSelectedTime } from './index.page.r.layout'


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

    this.asleep = false
    render() // dibuja el layout
    getWidget('hourDurationValue').setProperty(prop.TEXT, selectedHour)
    getWidget('minutesDurationValue').setProperty(prop.TEXT, selectedMinute)
    this.initListeners()
  },

  initListeners() {
    //Listeners para abrir el selector de tiempo al hacer click en horas o minutos
    getWidget('hourDurationValue').addEventListener(event.CLICK_UP, () => {
      const selectedTime = getSelectedTime()
      push({ url: 'page/settime/settime.page', 
      params: JSON.stringify({ hour: selectedTime.hour, minute: selectedTime.minute }) }) //Enviar los valores actuales para que se muestren al abrir el selector de tiempo
    })

    getWidget('minutesDurationValue').addEventListener(event.CLICK_UP, () => {
      const selectedTime = getSelectedTime()
      push({ url: 'page/settime/settime.page', 
      params: JSON.stringify({ hour: selectedTime.hour, minute: selectedTime.minute }) })
    })

    getWidget('startBtn').addEventListener(event.CLICK_UP, () => {
      showToast('Detección iniciada...')
      //this.monitorSleep()
    })
  },

  // monitorSleep() {
  //   const hr = createSensor(id.HEART)
  //   const accel = createSensor(id.ACCEL)
  //   let lastMove = Date.now()
  //   let baseRate = null
  //   let asleep = false

  //   accel.addEventListener('change', (data) => {
  //     if (Math.abs(data.x) > 0.1 || Math.abs(data.y) > 0.1 || Math.abs(data.z) > 0.1) {
  //       lastMove = Date.now()
  //     }
  //   })

  //   hr.addEventListener('change', (rate) => {
  //     if (!baseRate) baseRate = rate
  //     const still = Date.now() - lastMove
  //     if (!asleep && still > 5 * 60 * 1000 && rate < baseRate * 0.9) {
  //       asleep = true
  //       hr.stop()
  //       accel.stop()
  //       this.onSleepDetected()
  //     }
  //   })

  //   hr.start()
  //   accel.start()
  // },

  // onSleepDetected() {
  //   const durationMs = this.duration * 60 * 1000
  //   showToast('Dormido detectado, alarma ajustada!')
  //   setTimeout(() => {
  //     startApp({ url: 'pages/alarm/alarm', param: 'wake' })
  //   }, durationMs)
  // }
})
