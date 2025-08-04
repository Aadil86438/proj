<template>
  <v-row>
    <v-col
      cols="12"
      sm="6"
      md="3"
      v-for="product in products"
      :key="product.name"
    >
      <v-card>
        <v-card-title>{{ product.name }}</v-card-title>
        <v-card-subtitle>\${{ product.price }}</v-card-subtitle>
        <v-card-actions>
          <v-btn color="primary" @click="add(product)">Add to Cart</v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
export default {
  name: "ProductList",
  computed: {
    products() {
      return this.$store.getters.products;
    },
  },
  methods: {
    add(product) {
      this.$store.dispatch("addToCart", product);
    },
  },
};
</script>
