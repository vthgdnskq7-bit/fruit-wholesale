const app = getApp()

Page({
  data: {
    cart: [],
    receiverName: '',
    receiverPhone: '',
    totalAmount: '0.00'
  },

  onLoad() {
    this.setData({
      cart: app.globalData.cart || [],
      receiverName: app.globalData.receiver.name,
      receiverPhone: app.globalData.receiver.phone
    })
    this.calculateTotal()
  },

  updateQuantity(e) {
    const id = e.currentTarget.dataset.id
    const type = e.currentTarget.dataset.type
    let cart = this.data.cart
    const index = cart.findIndex(item => item.id === id)
    
    if (index > -1) {
      if (type === 'add') {
        cart[index].quantity += 1
      } else if (type === 'minus') {
        if (cart[index].quantity > 1) {
          cart[index].quantity -= 1
        } else {
          cart.splice(index, 1)
        }
      }
    }
    
    app.globalData.cart = cart
    this.setData({ cart })
    this.calculateTotal()
  },

  removeItem(e) {
    const id = e.currentTarget.dataset.id
    let cart = this.data.cart.filter(item => item.id !== id)
    app.globalData.cart = cart
    this.setData({ cart })
    this.calculateTotal()
  },

  calculateTotal() {
    let total = 0
    this.data.cart.forEach(item => {
      total += item.price * item.quantity
    })
    this.setData({ totalAmount: total.toFixed(2) })
  },

  onShow() {
    this.calculateTotal()
  },

  goToConfirm() {
    const receiverName = this.data.receiverName
    const receiverPhone = this.data.receiverPhone
    
    if (!receiverName || !receiverPhone) {
      wx.showToast({ title: '请填写收货信息', icon: 'none' })
      return
    }
    
    if (!/^1[3-9]\d{9}$/.test(receiverPhone)) {
      wx.showToast({ title: '手机号格式错误', icon: 'none' })
      return
    }
    
    if (this.data.cart.length === 0) {
      wx.showToast({ title: '购物车为空', icon: 'none' })
      return
    }
    
    app.globalData.receiver = {
      name: receiverName,
      phone: receiverPhone
    }
    
    wx.navigateTo({ url: '/pages/confirm/confirm' })
  },

  inputName(e) {
    this.setData({ receiverName: e.detail.value })
  },

  inputPhone(e) {
    this.setData({ receiverPhone: e.detail.value })
  }
})
