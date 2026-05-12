function caseInSwitch(val){
     var answer = "";
     switch(val){
     case 1:
    answer ="alpha";
            break;
            case 2:
                answer = "beta";
                break;
                case 3:
                    answer = "gama";
                    break;
                    case 4:
                        answer = "delta";
                        break;
                        default :
                        answer ="stuff";
                        break;
     }
     return answer;
}
console.log(caseInSwitch(5))