const removeFromArray = function(arr, ...args) {
    const newArr = [];

    arr.forEach(arrItem => {
        if (!args.includes(arrItem)) {
            newArr.push(arrItem);
        }
    });

    return newArr;
};

// Do not edit below this line
module.exports = removeFromArray;
