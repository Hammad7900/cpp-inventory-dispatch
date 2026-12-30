const area = document.querySelector('section')
const key = 'inventory'
function mount(){
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
  if (key === 'inventory') {
    const stock = area
    let units = 5
    const [sell, restock] = stock.querySelectorAll('button')
    const report = text => { stock.querySelector('output').textContent = text + ' · ' + units + ' in stock' }
    sell.addEventListener('click', () => {
      const input = stock.querySelector('input')
      if (!input.value || !input.validity.valid) return report('Enter a positive whole number')
      if (input.valueAsNumber > units) return report('Sale declined')
      units -= input.valueAsNumber
      report('Sale recorded')
    })
    restock.addEventListener('click', () => { units += 5; report('Restocked') })


    return
  }
}
mount()
