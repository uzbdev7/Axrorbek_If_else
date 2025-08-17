function findRestaurant(list1, list2){
    let obj = {};
    for (let i = 0; i < list1.length; i++) {
        for (let j = 0; j < list2.length; j++) {
            if (list1[i] === list2[j]){
                let sum = i + j;
                obj[list1[i]] = sum;
            }
        }
    }
    return obj; 
}

function getMin(obj){
    let natija = [];
    let min = Math.min(...Object.values(obj)); 
    for (let key in obj){

        if (obj[key] === min){

            natija.push(key);
        }
    }
    return natija; 
}

let common = findRestaurant(
  ["happy","sad","good"],
  ["sad","happy","good"]
);
console.log("obj:", common);  
console.log("natija:", getMin(common)); 
