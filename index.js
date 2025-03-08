const isEligible = (age) => {
    if(age >= 18){
        return "Eligible";
    } else {
        return "Not Eligible";
    }
}

module.exports = isEligible;