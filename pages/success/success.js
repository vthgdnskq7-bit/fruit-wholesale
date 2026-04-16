const app = getApp()

Page({
  data: {
    cart: [],
    receiver: {},
    orderNo: '',
    orderTime: '',
    totalAmount: '0.00',
    wechatId: 'Lin101888'
  },

  onLoad() {
    const lastOrder = wx.getStorageSync('lastOrder') || {}
    
    this.setData({
      cart: lastOrder.cart || [],
      receiver: lastOrder.receiver || {},
      orderNo: lastOrder.orderNo || '',
      orderTime: lastOrder.orderTime || '',
      totalAmount: lastOrder.totalAmount || '0.00'
    })
  },

  copyWechat() {
    wx.setClipboardData({
      data: this.data.wechatId,
      success: () => {
        wx.showToast({ title: '微信号已复制', icon: 'success' })
      }
    })
  },

  copyOrder() {
    let orderText = `【订单信息】\n`
    orderText += `订单号：${this.data.orderNo}\n`
    orderText += `下单时间：${this.data.orderTime}\n\n`
    orderText += `【收货信息】\n`
    orderText += `收货人：${this.data.receiver.name}\n`
    orderText += `电话：${this.data.receiver.phone}\n\n`
    orderText += `【商品清单】\n`
    
    this.data.cart.forEach(item => {
      orderText += `${item.name} x${item.quantity}${item.unit} = ¥${item.subtotal}\n`
    })
    
    orderText += `\n合计：¥${this.data.totalAmount}`
    
    wx.setClipboardData({
      data: orderText,
      success: () => {
        wx.showToast({ title: '订单已复制', icon: 'success' })
      }
    })
  }
})