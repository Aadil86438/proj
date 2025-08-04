<template>
  <v-container>
    <v-form @submit.prevent="handleSignup">
      <v-text-field v-model="email" label="Email" required />
      <v-text-field
        v-model="password"
        label="Password"
        type="password"
        required
      />
      <v-btn type="submit" color="primary">Signup</v-btn>
    </v-form>
  </v-container>
</template>

<script>
export default {
  name: "SignupPage",
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    handleSignup() {
      this.$store
        .dispatch("register", {
          email: this.email,
          password: this.password,
        })
        .then((success) => {
          if (success) {
            alert("Signup successful");
            this.$router.push("/login");
          } else {
            alert("User already exists");
          }
        });
    },
  },
};
</script>
