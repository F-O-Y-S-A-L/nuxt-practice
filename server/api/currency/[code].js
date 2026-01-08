export default defineEventHandler(async (event) => {
   const { code } = event.context.params
   const config = useRuntimeConfig()
   const currencyKey = config.currencyKey

   const uri = `https://v6.exchangerate-api.com/v6/${currencyKey}/latest/${code}`

   const data = await $fetch(uri)

   return data
})    