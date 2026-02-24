let runningTotal = 0;
let buffer = "0";
let previosuOperator;
const screen = document.querySelector('.screen');

function buttonClick(value){
    if(isNaN(value)){
        handleSymbol(value);
        } else{
            handleNumber(value);
        }
        screen.innerText = buffer;
        
}
function handleSymbol(Symbol){
    switch(Symbol){
        case 'c':
            buffer = '0';
            runningTotal= 0;
            break;
        case '=':
            if(previosuOperator === null){
                return
            }
            flushOperation(parseInt(buffer));
            previosuOperator = null;
            buffer = runningTotal;
            runningTotal = 0;
            break;
        case '←':
            if(buffer.length === 1){
                buffer = '0';
            } else{
                buffer = buffer.substring(0, buffer.length - 1);

            }
            break;
            case '+':
            case '−':
            case '×':
            case '÷':
                handleMath(Symbol);
                break;
    }
}

function handleMath(Symbol){
    if(buffer === '0'){
        return;
    }
    const intBuffer = parseInt(buffer);
    if(runningTotal===0){
        runningTotal = intBuffer;

    }else{
        flushOperation(intBuffer)
    }
    previosuOperator = Symbol;
    buffer = '0';
        
}
function flushOperation(intBuffer){

    if(previosuOperator === '+'){
        runningTotal += intBuffer;
    }
    else if(previosuOperator=== '−' ){
        runningTotal -= intBuffer;}


    else if(previosuOperator=== '×' ){
        runningTotal *= intBuffer;}

    else if(previosuOperator=== '÷' ){
        runningTotal /= intBuffer;}


}
function handleNumber(numberString){
    if(buffer === "0"){
        buffer = numberString;
    }
    else{
        buffer += numberString;
    }
}
function init(){
    document.querySelector('.calc-buttons').
    addEventListener('click', function(event){
        buttonClick(event.target.innerText);
    })
}
init();