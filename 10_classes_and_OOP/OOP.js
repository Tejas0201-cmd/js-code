// Object Literal

const user = {
    userName: "Anshika",
    loginCount: 0,
    signedIn: true,

    getUserdetails: function(){
      //  console.log("User details detected");
      console.log(`Username: ${this.userName}`)

      // here this  ->  it is used to indicate the current function or current context or the object
    }
}


console.log(user.userName);
console.log(user.getUserdetails());



// Constructor function ->everytime it give new instance


// new  ->  this is a constructor function ( makes a new context )

function User(userName , loginCount , isLoggedIn){
    this.userName = userName
    this.loginCount = loginCount
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.userName}`);
    }

    return this       // not necessary to write
}

const UserOne = new User("Anshika Tripathi" , 0 , true)
const UserTwo = new User("Tejas Tripathi" , 0 , true)

console.log(UserOne)
console.log(UserTwo)

console.log(UserOne.constructor)

// Constructor -> it is a property which gives reference to itself only