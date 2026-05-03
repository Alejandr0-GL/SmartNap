import { render, getWidget, getSelectedTime, setSelectedTime } from './index.page.r.layout'
import { event, prop } from '@zos/ui'
import { createSensor, id } from '@zos/sensor'
import { showToast} from '@zos/app'
import { push } from '@zos/router'

import { set } from '@zos/alarm'
import { Time } from '@zos/sensor'
import { cancel } from '@zos/alarm'

import { getAllAlarms } from '@zos/alarm'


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

    this.asleep = false
    render() // dibuja el layout
    const currentTime = getSelectedTime()
    getWidget('hourDurationValue').setProperty(prop.TEXT, currentTime.hour)
    getWidget('minutesDurationValue').setProperty(prop.TEXT, currentTime.minute)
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

      const time = new Time()

      const selectedTime = getSelectedTime()
      console.log('Detección iniciada...')

      //Convierte el tiempo seleccionado a segundos (duracion)
      const selectedTimeSeconds = Number(selectedTime.hour) * 3600 + Number(selectedTime.minute) * 60
      console.log("Tiempo seleccionado en segundos", selectedTimeSeconds);

      // Tiempo UTC actual en segundos
      const currentTimeMiliseconds = time.getTime()
      const utcSeconds = Math.floor(currentTimeMiliseconds / 1000)
      console.log("Tiempo actual en milisegundos", currentTimeMiliseconds)

      // Offset actual fijo para pruebas: UTC-5 (Colombia) -- Queda pendiente ajustar el offset dinámicamente según la zona horaria del usuario o permitir que el usuario lo configure manualmente en caso de que el reloj no proporcione esta información. Por ahora, se asume un offset fijo de -5 horas para convertir UTC a hora local. Esto significa que se restan 5 horas (5 * 3600 segundos) al tiempo UTC para obtener la hora local. Es importante tener en cuenta que este enfoque no ajusta automáticamente el horario de verano u otras variaciones de zona horaria, por lo que podría ser necesario implementar una solución más robusta en el futuro para manejar diferentes zonas horarias y cambios de horario.
      const offsetSeconds = -5 * 3600

      // Tiempo local actual en segundos del dia (derivado de UTC + offset)
      const localSecondsNow = (utcSeconds + offsetSeconds) % 86400
      const normalizedLocalSecondsNow = localSecondsNow < 0 ? localSecondsNow + 86400 : localSecondsNow

      // Hora local objetivo (duracion + hora local actual)
      const targetLocalSeconds = (normalizedLocalSecondsNow + selectedTimeSeconds) % 86400

      // Para alarmas por duracion, basta sumar a UTC
      const totalSeconds = utcSeconds + selectedTimeSeconds
      
      const displayHour = Math.floor(targetLocalSeconds / 3600).toString().padStart(2, '0')
      const displayMinute = Math.floor((targetLocalSeconds % 3600) / 60).toString().padStart(2, '0')

      //Configura la alarma con el tiempo total en segundos como lo pide la API de alarma del reloj
      const option = {
        url: 'page/alarm/alarm.page',
        time: totalSeconds, //Este tiempo va en segundos mediante un conversor de tiempo unix
        params: JSON.stringify({ hour: displayHour, minute: displayMinute })
      }
      const id = set(option)
      console.log("Estado de la alarma:",id);
      console.log("Total de segundos", totalSeconds);

      const allAlarms = getAllAlarms()
      console.log('Alarmas actuales:', allAlarms)
      push({
        url: 'page/confirm/confirm.page',
        params: JSON.stringify({
          hour: displayHour,
          minute: displayMinute,
          alarmId: id,
          totalSeconds
        })
      })

      //Elimina alarma para pruebas, luego se puede eliminar esta línea para que la alarma funcione normalmente
      //cancel(id-1) // El id de la alarma es el número total de alarmas, por lo que al crear una nueva alarma, el id será igual al número total de alarmas. Para eliminar la alarma recién creada, se resta 1 al id total de alarmas.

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
