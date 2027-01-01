const user = {
    username :"himanshu ",
    price : 999     ,

    welcomemessage : function() {
        console.log(`${this.username} , Welcome to the website`) // this key word is used to refer the current context 
        console.log(this)
    }
}
user.welcomemessage()
user.username = "Dhruv"
user.welcomemessage()

console.log(this)


// function gupta () {
//     let username = "Dhruv"
//     console.log(this.username)
// }
// gupta()


// const chai = function() {
//     let username = "dhruv"
//     console.log(this.username)
// }
// chai()

// Arrow function
const chai = () => {
    let username = "dhruv"
    console.log(this.username)
}
chai()

const addTwo = (num1 , num2 ) => {
    return num1 + num2
}
console.log(addTwo(3,4))

const addTwo1 = (num1 , num2 ) => num1 + num2

console.log(addTwo(3,4))
