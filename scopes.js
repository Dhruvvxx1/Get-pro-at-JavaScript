let a = 300
if ( true ) {
    let a = 10
    const b = 20
   // var c = 30 
   console.log("inner :", a)
}
console.log(a)
// console.log(b)
//console.log(c)

function one () {
    const username = "dhruv"
    
    function two (){
        const website = "Youtube"
        console.log(username)
    }
   // console.log(website)

    two()
}
one()


if (true) {
    const username = "Dhruv"
    if (username === "Dhruv") {
        const website = "youtube"
        console.log(username + website )
    }
    //console.log(website)
}
//console.log(username)


//******************************intersting **********************************************
addone(6)
function addone(num){
return num +1
}


const addTwo = function(num){
    return num +2
}
console.log(addTwo(2))