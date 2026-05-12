function  testSize(num){
    if (num < 5){
        return "Tiny"
    }else if (num < 10){
        return "Small"
    }else if (num < 15){
        return "Meduim"
    }else if (num < 20){
        return "Large"
    }else {
        return "Huge"
    }

    }
    console.log(testSize(3))