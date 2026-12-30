// Behaviour of JS  ->  Protoypal behaviour


// JS me har ek cheez object hoti hi hai , function -> function hai , pr agar hum chahe to use object ki tarah bhi behave kara sakte hai

// Object ka jo prototype hai ->    null hota hai


function mutliply5(num){
    return num * 5
}

mutliply5.power = 2

console.log(mutliply5(5));
console.log(mutliply5.power);
console.log(mutliply5.prototype);

// Yaha prototype jo hai method aur properties uss particular function ki store krta hai

// this points to the current object being created (not the function itself)

// When you run new createUser("tejas", 10):
// 1. this creates a blank object: { }
// 2. this.username = username adds a key-value pair to it: { username: "tejas" }

// this  ->  ye this indicate krta hai ki jisne bhi bulaya hai uske pass jao

// jis ka mtlb ->>>  this

// JS new keyword ke through constructor function deti hai / leti hai



function createUser(username , score){
    this.username = username
    this.score = score
}

createUser.prototype.increment = function(){
    this.score++
}
createUser.prototype.printMe = function(){
    console.log(`Price is ${this.score}`)
}

const mySelf = new createUser("Tejas",100)
const her = createUser("Anshika",101)

mySelf.printMe()



/*

Here's what happens behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new JavaScript object.

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.

The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.

*/