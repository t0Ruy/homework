const users = [
  { name: "Alex", age: 24, isAdmin: false },
  { name: "Bob", age: 13, isAdmin: false },
  { name: "John", age: 31, isAdmin: true },
  { name: "Jane", age: 20, isAdmin: false },
];
const AddUser = [
  { name: "Ann", age: 19, isAdmin: false },
  { name: "Jack", age: 43, isAdmin: true },
];
users.push(...AddUser);
console.log(users);

function getUserAverageAge(us) {
  let sum = 0;
  for (let i = 0; i < us.length; i++) {
    sum += us[i].age;
  }
  return sum / us.length;
}
console.log(getUserAverageAge(users));

function getAllAdmin(users) {
  const admin = [];
  for (let i = 0; i < users.length; i++) {
    if (users[i].isAdmin) {
      admin.push(users[i]);
    }
  }
  return admin;
}
console.log(getAllAdmin(users));

function first(arr, n) {
  if (n === undefined) {
    return arr[0];
  }
  if (n === 0) {
    return [];
  }
  let result = [];
  for (let i = 0; i < n && i < arr.length; i++) {
    result.push(arr[i]);
  }
  return result;
}

console.log(first(users, 3));
