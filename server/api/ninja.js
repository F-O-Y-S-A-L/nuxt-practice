export default defineEventHandler(async (event) => {
   // handle query params 
   // const { name } = getQuery(event)

   // // handle post data
   // const { age } = await readBody(event)

   // api call with private key
   const  frankfurter  = await $fetch('https://api.frankfurter.app/latest')
   const weather = await $fetch('https://api.open-meteo.com/v1/forecast?latitude=23.81&longitude=90.41&hourly=temperature_2m,precipitation')

   return {
      frankfurter,
      weather
   } 
})         