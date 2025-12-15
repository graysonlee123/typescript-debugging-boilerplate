(() => {
  const dayOfMonth = new Date().getDate()
  const isEvenDayOfMonth = Boolean(dayOfMonth % 2)

  console.log((isEvenDayOfMonth ? 'Even': 'Odd') + ' day of month.')
  debugger
})()
