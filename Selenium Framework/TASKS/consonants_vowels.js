let str = ("Hello World how are you!").toLowerCase();
let consonantsList = "bcdfghjklmnpqrstvwxyz";
let vowelsList = "aeiou";
let consonants = 0;
let vowels = 0;
for (i = 0; i <= str.length; i++){
    char = str[i];
    if (consonantsList.includes(char)){
        consonants++;
    }
    else if(vowelsList.includes(char)) {
        vowels++;
    }
}
console.log(`Vowels: ${vowels} Consonants: ${consonants}`);