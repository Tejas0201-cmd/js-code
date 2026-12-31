class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username : ${this.username}`);
    }

    static createId(){
        return `123`
    }

    // static -> ye parents ki jo property hum chahte hai use access nhi krne deta child ko ya jo bhi inherit hua hai parent se use , access deny krdeta hai
}

const Tejas = new User("Tejas")
console.log(Tejas.createId());

class Teacher extends User {
    constructor(username , email){
        super(username)
        this.email = email
    }
}

const my = new Teacher("me" , "me@gmail.com")
console.log(my.createId())


// Remember  ->  this har jagah use hota hai maximum of the times , bina iske reference nhi milta current context ka to vo code crash ho sakta hai