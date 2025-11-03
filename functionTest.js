export function capitalize(str){
    if(!str) return;
    else{
        return str[0].toUpperCase()+str.slice(1);
    }
}

export function reverseStr(str){
    if(!str) return;
    else{
        return str.split('').reverse().join('');
    }
}

export const calculator = () =>{
    function add(a,b){
        if (typeCheck(a,b)){
            return Math.round((a + b)*10000)/10000;
        }
        else return ;
    }

    function subtract(a,b){
        if(typeCheck(a,b)){
            return Math.round((a -b)*100000)/100000;
        }
        else return ;
    }

    function multiply(a,b){
        if(typeCheck(a,b)){
            return Math.round((a*b)*100000)/100000;
        }
        else return;
    }

    function divide(a,b){
        if(typeCheck(a,b)){
            return a/b;
        }
        else return;
    }

    return {add,subtract,multiply,divide};
}

function typeCheck(a,b){
    if(!a || !b) return false;
    else if(typeof a !=='number' || typeof b !== 'number')return false;
    else{
        return true
    };
}

export function caesarCipher(str,key){
    let newStr = [];
    if(!str) return;
    for(let i = 0; i < str.length; i++){
        let charCode = str.charCodeAt(i);
        let newCharCode;
        if(charCode < 91 && charCode > 64) {
            newCharCode = charCode + key;
            if (newCharCode > 90){
                newCharCode = newCharCode - 26;
            }
        }
        else if(charCode > 96 && charCode < 123){
            newCharCode = charCode + key;
            if(newCharCode > 122){
                newCharCode = newCharCode - 26;
            }
        }
        else newCharCode = charCode;
        newStr.push(String.fromCharCode(newCharCode));
    }
    return newStr.join("");
}

export const analyzeArray = (array) => {
    const object = {};
    for(let i = 0; i < array.length; i++){
        if(typeof array[i] === 'string'){
            return;
        }
    }
    const sum = array.reduce((summing,current) => summing+current,0);
    const average = Math.round(sum/array.length*100)/100;
    let min = array[0];
    let max = array[0];
    for(let i =0; i < array.length; i++){
        if(min > array[i]) min = array[i];
    }

    for(let i =0; i < array.length; i++){
        if(max < array[i]) max = array[i];
    }

    object['average'] = average;
    object['length'] = array.length;
    object['min'] = min;
    object['max'] = max;
    return object;
}