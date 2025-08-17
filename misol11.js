function evenOddIndexSums(arr){
    let juft = 0
    let toq = 0
    for(key of arr){
        if(key % 2 == 0){
            juft += key
        }else{
            toq += key
        }
    }
    return `Juftlarini yigindisi:${juft}
    Toqlarini yigindisi:${toq}`
    
}

console.log(evenOddIndexSums([1, 2, 3, 4, 5, 6]));