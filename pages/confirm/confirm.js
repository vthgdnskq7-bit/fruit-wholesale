const app = getApp()

Page({
  data: {
    cart: [],
    receiver: {},
    orderNo: '',
    orderTime: '',
    totalAmount: '0.00'
  },

  onLoad() {
    const cart = app.globalData.cart || []
    const receiver = app.globalData.receiver || {}
    
    const orderNo = 'ORD' + Date.now()
    const now = new Date()
    const orderTime = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
    
    let totalAmount = 0
    const processedCart = cart.map(item => {
      const subtotal = item.price * item.quantity
      totalAmount += subtotal
      return {
        ...item,
        subtotal: subtotal.toFixed(2)
      }
    })
    
    this.setData({
      cart: processedCart,
      receiver,
      orderNo,
      orderTime,
      totalAmount: totalAmount.toFixed(2)
    })
  },

  confirmOrder() {
    const orderData = {
      cart: this.data.cart,
      receiver: this.data.receiver,
      orderNo: this.data.orderNo,
      orderTime: this.data.orderTime,
      totalAmount: this.data.totalAmount
    }
    wx.setStorageSync('lastOrder', orderData)
    app.globalData.cart = []
    app.globalData.receiver = {}
    wx.redirectTo({ url: '/pages/success/success' })
  },

  goBack() {
    wx.navigateBack()
  }
})