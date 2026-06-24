// You don't need === true for truthy checks
const name = "Lucas";

if (name){
    console.log("Welcome", name);
}else{
    console.log("Please enter a name");
}
// Checking if array has items
const items = []
if (items.length){
    console.log("Has Items");
}else{
    console.log("Empty");
}