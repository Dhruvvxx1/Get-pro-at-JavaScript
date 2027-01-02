//Immediately invoked function Expression  (IIFE)

// This is used to remove the pollution of Global Scope.

(function chai () {
    console.log(`DB connected`)
})();

( (name)  =>  {
    console.log(`DB CONNECTED  to ${name}`)
})("Dhruv")
