// getter & setter are to be used together

// getter -> no argument neccessary nedded

// setter -> argument needed necessarily

// to make get and set use the same name of the property to get and set it

// setter not to return anything

class User {
    constructor(username , email , password){
        this.username= username
        this.email = email
        this.password = password
    }

    get email(){
        return `${this.email.toUpperCase()} ` 

        // here original name of the property should not be written as by writing the same and setting it again the property will be setting again and it will cause to exceed in stack size so set it by using _ or any other symbol before the original property name
    }

    set email(mail){
        this.email = mail
    }

    get password(){
        return this._password.toUpperCase()
    }

    set password(value){
        this._password = value
    }
}

const her = new User("her" , "her@gm.com" , "123")
console.log(her.password);
console.log(her.email);