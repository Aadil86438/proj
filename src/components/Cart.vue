<template>
  <v-simple-table>
    <thead>
      <tr>
        <th>Product</th>
        <th>Price</th>
        <th>Quantity</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in cart" :key="item.name">
        <td>{{ item.name }}</td>
        <td>\${{ item.price }}</td>
        <td>{{ item.quantity }}</td>
      </tr>
      <tr>
        <td colspan="2"><strong>Total</strong></td>
        <td>
          <strong>\${{ total }}</strong>
        </td>
      </tr>
    </tbody>
  </v-simple-table>
</template>

<script>
export default {
  name: "ShopigCart",
  computed: {
    cart() {
      return this.$store.getters.cart;
    },
    total() {
      return this.$store.getters.cartTotal;
    },
  },
};
</script>
