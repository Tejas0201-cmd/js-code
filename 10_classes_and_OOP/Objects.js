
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