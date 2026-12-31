// jaise hi new keyword kaam me loge vaise hi constrcutor call ho jata hai

// class ke andr function likhne ki zrurat nhi hai vo apne aap uske andr jo bhi likhoge vo function hi rhega


class User {
    constructor (username , email , password){
        this.username = username;
        this.email = email;
        this.password = password;
    }

    encryptPassword(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }

} 

const chai = new User("chai" , "chai@gmail.com" , "123")
console.log(chai)
console.log(chai.encryptPassword());
console.log(chai.changeUsername());

// Behind the scene   ->  doing above things by function

function user(username , email , password){
    this.username = username;
    this.email = email;
    this.password = password;
}

User.prototype.encryptPassword= function(){
        return `${this.password}abc`
    }

User.prototype.changeUsername= function(){
        return `${this.username.toUpperCase()}`
    }

const tea = new User("tea" , "tea@gmail.com" , "123")

console.log(tea.changeUsername())
console.log(tea.encryptPassword())
