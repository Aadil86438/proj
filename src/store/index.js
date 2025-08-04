import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    users: [],
    currentUser: null,
    cart: [],
    products: [
      { name: "Pen", price: 10 },
      { name: "Book", price: 50 },
      { name: "Pencil", price: 5 },
      { name: "Bag", price: 100 },
    ],
  },
  mutations: {
    REGISTER_USER(state, payload) {
      state.users.push(payload);
    },
    LOGIN_USER(state, user) {
      state.currentUser = user;
    },
    LOGOUT_USER(state) {
      state.currentUser = null;
      state.cart = [];
    },
    ADD_TO_CART(state, product) {
      const item = state.cart.find((i) => i.name === product.name);
      if (item) {
        item.quantity += 1;
      } else {
        state.cart.push({ ...product, quantity: 1 });
      }
    },
  },
  actions: {
    register({ state, commit }, payload) {
      const exists = state.users.find((u) => u.email === payload.email);
      if (!exists) {
        commit("REGISTER_USER", payload);
        return true;
      }
      return false;
    },
    login({ state, commit }, payload) {
      const user = state.users.find(
        (u) => u.email === payload.email && u.password === payload.password
      );
      if (user) {
        commit("LOGIN_USER", user);
        return true;
      }
      return false;
    },
    logout({ commit }) {
      commit("LOGOUT_USER");
    },
    addToCart({ commit }, product) {
      commit("ADD_TO_CART", product);
    },
  },
  getters: {
    isLoggedIn: (state) => !!state.currentUser,
    products: (state) => state.products,
    cart: (state) => state.cart,
    cartTotal: (state) =>
      state.cart.reduce((total, item) => total + item.price * item.quantity, 0),
  },
});
