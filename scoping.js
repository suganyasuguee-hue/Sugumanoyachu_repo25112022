// Declare a global variable named genderType with value "female"
var genderType = "female";

function printGender()
 {
    // Declare a function-scoped variable color with value "brown" using let
    let color = "brown";
    
    // Create an if condition that checks whether genderType starts with "female"
    
    if (genderType.startsWith("female")) 
        {
            //  Declare a variable age = 30 using var
        var age = 30;
        
        //  Create a block-scoped variable color = "pink" using let
        let color = "pink";
        
        //Print the color inside the block
        console.log(color); // This will print "pink"
    }
    
    //  Print the value of age outside the if-block but inside the function
    console.log(age);
}

// Call the function and print the value of genderType globally
printGender();
console.log(genderType);

//Change the global variable named genderType with value “male” and observe the functionality of scoping in JavaScript
genderType = "male";
printGender();
console.log(genderType);
