<template>
  <v-container>
    <v-form @submit.prevent="handleLogin">
      <v-text-field v-model="email" label="Email" required />
      <v-text-field
        v-model="password"
        label="Password"
        type="password"
        required
      />
      <v-btn type="submit" color="primary">Login</v-btn>
      <v-btn text to="/signup">Signup</v-btn>
      <v-btn text to="/forgot-password">Forgot Password</v-btn>
    </v-form>
  </v-container>
</template>

<script>
export default {
  name: "LoginPage",
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    handleLogin() {
      this.$store
        .dispatch("login", {
          email: this.email,
          password: this.password,
        })
        .then((success) => {
          if (success) {
            this.$router.push("/dashboard");
          } else {
            alert("Invalid login");
          }
        });
    },
  },
};
</script>
