export let Str = "My name is Blah Blah!";

export function abc(Str){
    return Str.toUpperCase();
}

export function xyz(Str){
    return Str.toLowerCase();
}

export default function logger(code){
    return "this is a log of "+code;
}