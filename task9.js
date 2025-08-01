function task9(str){
    const vowels = [];
    const vowelLetters = str.toLowerCase();
    
    for (let i = 0; i < vowelLetters.length;i++){
        const help = vowelLetters[i];
        if ("a,e,i,o,u".includes(help)){
            vowels.push(help);
        }
    }
    vowels.sort();
    return vowels;
}
console.log(task9());
module.exports = { task9};