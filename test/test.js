 function toTitleCase (str) {
    if(!str) return "";
   return str[0].toUpperCase ()+str.slice(1).toLowerCase();

}
console.log(toTitleCase("hello"));
console.log(toTitleCase("HELLO"));
console.log(toTitleCase(""));