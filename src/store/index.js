import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const userInfo = ref({})
  const isLogin = ref(false)
  const orderType = ref('takein')
  const addresses = ref([{
    id: 1,
    user_id: 1,
    name: '梁先生',
    phone: '18666610100',
    gender: 0,
    address: '有间大厦',
    complete_address: '广东省深圳市宝安区福海大道118号',
    description: 'ABC1234',
    latitude: '',
    longitude: '',
    is_default: 1
  }])
  const address = ref({})
  const remark = ref('不打包')
  const martCart = ref([])

  function SET_ORDER_TYPE(val) { orderType.value = val }
  function SET_ADDRESS(val) { address.value = val }
  function SET_REMARK(val) { remark.value = val }
  function SET_USERINFO(val) { userInfo.value = val }
  function SET_ISLOGIN(val) { isLogin.value = val }

  function ADD_TO_MART_CART(product) {
    const idx = martCart.value.findIndex(i => i.id === product.id)
    if (idx > -1) {
      martCart.value[idx].number += product.number || 1
    } else {
      martCart.value.push({ ...product, number: product.number || 1 })
    }
  }

  function REMOVE_FROM_MART_CART(product) {
    const idx = martCart.value.findIndex(i => i.id === product.id)
    if (idx > -1) {
      martCart.value[idx].number -= 1
      if (martCart.value[idx].number <= 0) {
        martCart.value.splice(idx, 1)
      }
    }
  }

  function CLEAR_MART_CART() { martCart.value = [] }

  return {
    userInfo, isLogin, orderType, addresses, address, remark, martCart,
    SET_ORDER_TYPE, SET_ADDRESS, SET_REMARK, SET_USERINFO, SET_ISLOGIN,
    ADD_TO_MART_CART, REMOVE_FROM_MART_CART, CLEAR_MART_CART
  }
})
