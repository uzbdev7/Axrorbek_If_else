function arrayValuesTypes(array){
    let result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(typeof array[i]);
    }
    return result;
}
console.log(arrayValuesTypes([1, 2, "salom", {ism: "Axrorbek"}]));
