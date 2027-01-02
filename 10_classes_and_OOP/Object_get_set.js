// get -> iska mtlb memory se le aana

// set -> ye set krta hai , aur jo bhi naam rehta hai use ek property ki taarah behave karaata hai

const User = {
    _email: 't@tt.com',
    _password: "abc",

    get email(){
        return this._email.toUpperCase()
    },

    set email(value){
        this._email = value
    }
}

const tea = Object.create(User) 
console.log(tea.email);