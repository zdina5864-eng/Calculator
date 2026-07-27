
let currentExpression='';
let resultShown =false; 

function appendNumber(number){
    if(resultShown){
        currentExpression='';
        resultShown=false;
    }
    currentExpression+=number;
    document.getElementById('result').value=currentExpression;
}

function appendOperator(operator){
    currentExpression += ` ${operator}`;
    document.getElementById('result').value=currentExpression;
}

function calculateResult(){
    try{
        currentExpression = eval(currentExpression.replace('÷','/' ).replace('˟','*'));
        document.getElementById('result').value = currentExpression;
        resultShown=true;
    }catch(error){
        document.getElementById('result').value='Error';
}
        
    }


function clearResult(){
    currentExpression='';
    document.getElementById('result').value='';
}

function backSpace(){
    currentExpression=currentExpression.slice(0,-1);
    document.getElementById('result').value=currentExpression;
}

function toggleSign(){
    if(currentExpression.startsWith('-')){
        currentExpression=currentExpression.slice(1);
    }else{
        currentExpression='-'+currentExpression;
    }
    document.getElementById('result').value=currentExpression;
}

document.addEventListener('keydown',function(event){
   if(event.key>='0' && event.key<='9'){
       appendNumber(event.key);
   } 
    else if(event.key==='.'){
        appendNumber('.');
    }
    
     else if(event.key==='+' || event.key==='-' || event.key==='*' || event.key==='/'){
        appendOperator(event.key);
     }
    else if(event.key==='Enter'){
        event.preventDefault();
        calculateResult();
    }
    else if(event.key==='Backspace'){
        backSpace();
    }
    
    else if(event.key==='Escape'){
        clearResult();
    }
});
