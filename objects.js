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
// console.log(Jsuser)

Jsuser.greeting = function() {
    console.log("Hello Js User")
}
Jsuser.greetingTwo = function() {
    console.log(`hello Js USer ${this.name}`)
}
// console.log(Jsuser.greeting())
// console.log(Jsuser.greetingTwo())

//************************************ Object part 2 ************************************************************* */

const VscodeUser = new Object()  //Singleton object
//const VscodeUser1 = {}  // Non Singleton object
// console.log(VscodeUser)
// console.log(VscodeUser1)

VscodeUser.id = "abc@123"
VscodeUser.email = "user@gmail.com"
VscodeUser.Name = "Spiderman"

console.log(VscodeUser)

const regularUser = {
    email : "some@chatgpt.com",
    fullname : {
     username : {
        firstname : 'Dhruv',
        Lastname : 'Gupta'
     }
    }
}
console.log(regularUser.fullname.username.firstname)

// to combine the objects 

const obj1 = {
    1 : "a" , 2 :"b"
}
 const obj2 = {
    3 : 'c' , 4 : "d"
 }
//  const obj3 = Object.assign({} , obj1 , obj2) 
//  console.log(obj3)  

//   const obj3 = { ...obj1 , ...obj2}
//   console.log(obj3)

//   console.log(Object.keys(VscodeUser))
//   console.log(Object.values(VscodeUser))
//   console.log(Objects.entries(VscodeUser))

//   console.log(VscodeUser.hasOwnProperty('id'))

  //*********************************************object part 3**********************************************8 
  
  const course = {
    coursename : "js in hindi",
    price : 1999,
    CourseTeacher : "Dhruv"
  }

  const {CourseTeacher} = course
  console.log(CourseTeacher);


  // JSON 

//   {
//     "name " : "Dhruv "
//     "course " : " js in english "
//     "price " : 1000
//   }    // json format 

[
    {} ,
    {},
    {}
]
