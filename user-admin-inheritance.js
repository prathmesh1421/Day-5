class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  login() {
    return `${this.name} logged in`;
  }
}

class Admin extends User {
  constructor(name, email, role) {
    super(name, email);
    this.role = role;
  }

  deleteUser(user) {
    return `${this.name} deleted ${user.name}`;
  }
}

// Usage
const user1 = new User("Prathmesh", "prathmesh@gmail.com");
const admin1 = new Admin("Om", "om@gmail.com", "Super Admin");

console.log(user1.login());        // Prathmesh logged in
console.log(admin1.login());       // Om logged in
console.log(admin1.deleteUser(user1)); // Om deleted Prathmesh