const app = getApp()

const fruitList = [
  { id: 1, name: "蓝莓", price: 99, stock: 50, unit: "箱", image: "🫐", origin: "云南", tag: "special" },
  { id: 2, name: "爆炸青提", price: 280, stock: 50, unit: "箱", image: "🍇", origin: "新疆", tag: "hot" },
  { id: 3, name: "无籽红提", price: 230, stock: 60, unit: "箱", image: "🍇", origin: "新疆", tag: "hot" },
  { id: 4, name: "太阳李", price: 260, stock: 50, unit: "箱", image: "🍑", origin: "山东", tag: "direct" },
  { id: 5, name: "凤梨", price: 110, stock: 30, unit: "箱", image: "🍍", origin: "台湾", tag: "special" },
  { id: 6, name: "红玫瑰", price: 175, stock: 40, unit: "箱", image: "🍎", origin: "陕西", tag: "direct" },
  { id: 7, name: "火龙果", price: 5.5, stock: 250, unit: "个", image: "🐉", origin: "广西", tag: "hot" },
  { id: 8, name: "榴莲", price: 25.0, stock: 50, unit: "斤", image: "🥭", origin: "泰国", tag: "direct" }
]

Page({
  data: {
    banners: [
      { id: 1, image: "🍓", title: "新鲜水果 产地直供" },
      { id: 2, image: "🍊", title: "批发优惠 量大从优" },
      { id: 3, image: "🥝", title: "品质保证 新鲜到家" }
    ],
    specialFruits: [],
    hotFruits: [],
    directFruits: [],
    cartCount: 0
  },

  onLoad() {
    this.setData({
      specialFruits: fruitList.filter(f => f.tag === 'special'),
      hotFruits: fruitList.filter(f => f.tag === 'hot'),
      directFruits: fruitList.filter(f => f.tag === 'direct')
    })
  },

  onShow() {
    const cart = app.globalData.cart || []
    let total = 0
    cart.forEach(item => {
      total += item.quantity
    })
    this.setData({ cartCount: total })
  },

  addToCart(e) {
    const id = e.currentTarget.dataset.id
    const fruit = fruitList.find(f => f.id === id)
    
    if (fruit.stock <= 0) {
      wx.showToast({ title: '库存不足', icon: 'none' })
      return
    }

    let cart = app.globalData.cart || []
    const existIndex = cart.findIndex(item => item.id === id)
    
    if (existIndex > -1) {
      cart[existIndex].quantity += 1
    } else {
      cart.push({ ...fruit, quantity: 1 })
    }
    
    app.globalData.cart = cart
    wx.showToast({ title: '已加入购物车', icon: 'success' })
    this.onShow()
  },

  goToOrder() {
    const cart = app.globalData.cart || []
    if (cart.length === 0) {
      wx.showToast({ title: '购物车为空', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/order/order' })
  }
})
