function findMostCommonWord(matn, taqiqlangan) {
    let sozlar = matn
        .toLowerCase()
        .replace(/[^a-z\s]/g, "")  
        .split(/\s+/);

    let taqiqlanganSet = new Set(taqiqlangan);
    let hisob = {};

    for (let soz of sozlar) {
        if (soz !== "" && !taqiqlanganSet.has(soz)) {
            if (hisob[soz] === undefined) {
                hisob[soz] = 1;
            } else {
                hisob[soz] += 1;
            }
        }
    }

    let resultWord = "";
    let maxCount = -1;

    for (let kalit in hisob) {
        if (hisob[kalit] > maxCount) {
            maxCount = hisob[kalit];
            resultWord = kalit;
        }
    }

    return resultWord;
}

console.log(findMostCommonWord(
  "Bob hit a ball, the hit BALL flew far after it was hit.", 
  ["hit"]
));
