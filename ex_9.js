var myDog = {
"name":"jack",
"legs":4,
"tails":1,
"friends":["no friends"],

}
var nameValue = myDog.name;
var legsValue = myDog.legs;
console.log(nameValue)
console.log(legsValue)
myDog.color = "red"
console.log(myDog)
delete myDog.friends
console.log(myDog)
