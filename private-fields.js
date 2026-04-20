class BankAccount {
  #balance;

  constructor(owner, balance) {
    this.owner = owner;
    this.#balance = balance;
  }

  getBalance() {
    return this.#balance;
  }

  deposit(amount) {
    this.#balance += amount;
  }
}

const acc = new BankAccount("Prathmesh", 10000);

console.log(acc.getBalance()); // 10000
acc.deposit(500);
console.log(acc.getBalance()); // 10500