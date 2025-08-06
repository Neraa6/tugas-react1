export const appName = "User Manager";
let userCount = 0;

export const greetUser = (name) => `Halo, ${name}! Selamat datang di ${appName}.`;

export const addUser = (user) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!user) {
        reject("Nama user tidak boleh kosong!");
      } else {
        userCount++;
        resolve(`User ${user} berhasil ditambahkan. Total user: ${userCount}`);
      }
    }, 500);
  });
};

export class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  info() {
    return `${this.name} berusia ${this.age} tahun.`;
  }
}

export class Admin extends User {
  constructor(name, age, role) {
    super(name, age);
    this.role = role;
  }
  info() {
    return `${super.info()} Role: ${this.role}`;
  }
}
