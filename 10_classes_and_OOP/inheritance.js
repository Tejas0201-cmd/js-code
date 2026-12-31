class User {
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(`Username : ${this.username}`);
    }
}

// extend is like prototype

// Here extend word extends the created object below to the above created User one so therefore it will take username from the above object

// Here Teacher have instance of User not all the properties User have of Teacher , User -> Parent , Teacher -> Child

class Teacher extends User{
    constructor(username , email , password){
        super(username)
        //  super()  ->  used to share parents properties to child

        // Why we use super: To avoid repeating code in a child class by calling the parent's constructor (super()) to set up shared properties, or calling the parent's methods (super.method()) to reuse and add onto existing actions.


        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new Teacher("chai" , "chai@nb.com" , "123");

console.log(chai)
chai.addCourse()

const masalaChai = new User("masalaChai")
masalaChai.logMe()

console.log(chai instanceof Teacher)
// Here chai is instance of Teacher