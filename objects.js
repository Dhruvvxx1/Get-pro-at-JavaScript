//singleton - constructor

//OBject LIterals

//Object literals
const mySym = Symbol("key1")

const Jsuser = {
    name: "Dhruv",
    "fullname": "Dhruv Gupta",
    [mySym] : "myKey1",  //Important REmember the Syntax of Symbol
    age : 18,
    location : "jaipur",
    Email : "genzdhruv30@gamil.com",
    lastLogindays : ["monday" , "Saturday"],
    isLOggedin : false
}
// console.log(Jsuser.name)
// console.log(Jsuser["Email"])
// console.log(Jsuser["fullname"])
// console.log(Jsuser[mySym])
// console.log( typeof Jsuser[mySym])

Jsuser.Email = "genzzzzzdhruvxxx@gmail.com"
//Object.freeze(Jsuser)
Jsuser.Email ="genzdhruv@gmail.com"
console.log(Jsuser)

Jsuser.greeting = function() {
    console.log("Hello Js User")
}
Jsuser.greetingTwo = function() {
    console.log(`hello Js USer ${this.name}`)
}
console.log(Jsuser.greeting())
console.log(Jsuser.greetingTwo())