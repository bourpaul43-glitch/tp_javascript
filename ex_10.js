function phoneticLookup(val){
    var resul = "";
    var loockup = {
        "alpha": "Adams",
        "bravo":"boston",
        "charlie":"chicago",
        "delta":"denver",
        "echo":"Easy",
        "foxtrot":"franck"
    };
    resul = loockup[val];
    return resul;

}
console.log(phoneticLookup("bravo"));