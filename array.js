const t1 = {
  name: "Alice",
  age: 25,
  city: "London"
}

let r1 = Object.entries(t1).map(([key, value]) => ['user_' + key, value])


console.log(r1)

