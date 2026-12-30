const area = document.querySelector('section')
const key = 'dispatch'
function mount(){
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
  if (key === 'dispatch') {
    const queue = area
    const orders = [101, 102, 103]
    let next = 104
    const reportOrders = msg => { queue.querySelector('output').textContent = msg + (orders.length ? 'Waiting · #' + orders.join(' → #') : 'No orders waiting.') }
    const [dispatch, add] = queue.querySelectorAll('button')
    dispatch.onclick = () => reportOrders(orders.length ? 'Sent #' + orders.shift() + '. ' : '')
    add.onclick = () => {
      if (orders.length < 6) orders.push(next++)
      reportOrders(orders.length === 6 ? 'Demo queue full. ' : '')
    }
    reportOrders('')

    return
  }
}
mount()
