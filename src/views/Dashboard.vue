<template>
  <v-container>
    <v-btn @click="logout" color="error">Logout</v-btn>
    <ProductList />
    <Cart />
  </v-container>
</template>

<script>
import ProductList from "../components/ProductList.vue";
import Cart from "../components/Cart.vue";

export default {
  name: "DashboardPage",
  components: {
    ProductList,
    Cart,
  },
  methods: {
    logout() {
      this.$store.dispatch("logout");
      this.$router.push("/login");
    },
  },
};
</script>
