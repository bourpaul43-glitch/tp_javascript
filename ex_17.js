const person = {
  name: "John",
  greet: () => {
    return this.name;
  }
};
console.log (person.greet())