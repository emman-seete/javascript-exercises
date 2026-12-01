const leapYears = function(yr) {
    const isCentury = yr % 100 === 0;
    const isDivisibleByFour = yr % 4 === 0;
    const isDivisibleByFourHundred = yr % 400 === 0;

    if (isDivisibleByFour && !isCentury) return true;
    if (isDivisibleByFourHundred) return true;

    return false;
};

// Do not edit below this line
module.exports = leapYears;
