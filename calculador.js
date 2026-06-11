//selecionar os elementos


const num1 =document.querySelector('#num-1');
const num2 =document.querySelector('#num-2');

const resulatado =document.querySelector('#resultado')
const btnSoma = document.querySelector('#btnSoma');
const btnSub = document.querySelector('#btnSub');
const btnMulti = document.querySelector('#btnMulti');
const btnDivi = document.querySelector('#btnDivi');


//criamos a função responsavel pelos calculos
function calcular(operacao){
    if(num1.value=== "" || num2 === ""){
        resultado.textContent = "digite algo";
        return

    }

    const a = Number(num1.value); 
    const b = Number(num2.value);
    let respota; 
    
    if(operacao === 'soma'){
        respota = a+b;
    }
    //Todo: DEMAIS OPERAÇÕES
    else if(operacao === 'sub'){
        respota = a-b;
    }

    else if(operacao === 'multi'){
        respota = a*b;
    }

    else if(operacao === 'divi'){
        respota = a/b;
    }

  

    //altera o texto visivel do elemento <p> de resultado no html
    resulatado.textContent = respota;
    
}




//criamos os eventos
btnSoma.addEventListener('click', () =>{
   //alert("teste");
    calcular('soma');

});

btnSub.addEventListener('click', () =>{
   //alert("teste");
    calcular('sub');

});

btnMulti.addEventListener('click', () =>{
   //alert("teste");
    calcular('multi');

});



btnDivi.addEventListener('click', () =>{
   //alert("teste");
    calcular('divi');

});


btnLimpar.addEventListener('click',() =>{
 num1.value="";
 num2.value="";
 resulatado.textContent="-";   


})


document.addEventListener('keydown', (e) => {


    
})



