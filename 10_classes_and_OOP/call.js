// call ->  to hold reference of the called function in a function , else any statement from the called function will be executed and the context of the function will be removed and for the purpse we called the function it would not be done, as by only calling it without using call only reference comes it dont executes any variable functionality

// call -> it may be optional to give [ this ] as 1st parameter into it

// call  ->  ye humara current execution context kisi aur ko pass kr deta hai

function SetUsername(username){
    // complex database calls
    this.username = username
}

function createUser(username , email , password){
    SetUsername.call(this, username)
    // uprwale function me jo this hai vo function ko yaha call krne pe gayab ho jayega isliye hum yaha apna this de rahe   ,  jisse hume iss function ka current context mil raha jisse yaha pass ki gayi value milegi output me

    this.email = email
    this.password = password
}

const chai = new createUser("Chai" , "chai@nb.com" , 1987)
console.log(chai)