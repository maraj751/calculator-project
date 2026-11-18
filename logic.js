    // let name = "Esha Afzal";
    // let age = 23;
    // let university = "Virtual University ";
    // let favLang = "JavaScript";

    // console.log(name,age,university,favLang);
    // const info = {
    //     name : "Esha Afzal",
    //     age :23,
    //     university : "Virtual University ",
    //     favLang : "JavaScript",
    // }
    // console.log("this is an object that show information about me : ",info);

    //  let num1 = 20;
    //  let num2 = 40;
  
    //     function add(){
    //         return num1+num2;
    //     } 
    //     function sub(){
    //         return num1-num2;
    //     } 
    //     function divide(){
    //         return num1/num2;
    //     } 
    //     function mul(){
    //         return num1*num2;
    //     } 
    //     function modulus(){
    //         return num1%num2;
    //     } 
    //     console.log(add());
    // console.log(" Sum is ",num1+num2);
    // console.log("Subtraction is ",num1-num2); 
    // console.log("Division is ",num1/num2);
    // console.log("multiplication is ",   num1*num2);
    // console.log("Modulus is ",num1%num2);

    // let no = 23;
    //     if(no%2==0){
    //     console.log( no , " is even");
    //     }else{

    //     console.log( no , " is odd");
    //     };
    
    // let ageCal =  (age >= 18 ) ? "you can apply":"you are too young";

    // console.log(ageCal);
        
    // let no1 = 34 ;
    // let no2 = 45 ;
    // let no3 = 45 ;
    //  if ( no1 >= no2 && no1 >= no3){
    //         console.log( "  greatest number is" ,no1);
    //     } else if (no2 >= no1 && no2 >= no3){
    //         console.log( " greatest number is",no2);
    //     } else{
    //         console.log( "  greatest number is" ,no3);
    //      }
    
    // let number = 100 ;
    // let sum = 0;
    //      for(let i = 0 ; number>=i;i+=2){  
    //         sum = sum+i;
    //      };
    //      console.log(" sum is " ,sum);


    // let Nam = 7;
    // let product = 0;
    //      for(let i = 1;i <= 10; i++){
    //      product = 7*i;
    //      console.log("7 * " , i ,"= " ,product);
    //      };
    
    // for(i = 10 ; i >=1  ; i--){
                    //     later work on it 
    //     for(j = 1 ; j<i ; j++){
    //         console.log(i ,j);
    //     }
    // }     
//     let i = 50;
//          while( i != 0){
//          console.log( "number is" , i);
//          i--;
//          }

//     let calculateArea =( length,width) => {
//         return length * width;
//     }   
        
//          console.log(calculateArea(33,54));

// info.university = "NUMS " ;
// console.log(info)    ;
// calculators logic buliding
    let buttons = document.querySelectorAll("button");
    let screen = document.querySelector("#screen");
    let firstNumber= 0;
    let secondNumber = 0;
    let operator = "";

         
    calculation = () =>{
        switch(operator){
            case "+":
                screen.value = firstNumber + secondNumber;
                break;

                 case "-":
                screen.value = firstNumber - secondNumber;
                break;
                 case "*":
                screen.value = firstNumber * secondNumber;
                break;
                 case "/":
                screen.value = (secondNumber !== 0) ? firstNumber/secondNumber:"can't  divide by zero";
                break;
                 case "%":
                screen.value = firstNumber % secondNumber;
                break;
                

        }
    }
    
    
         buttons.forEach((button) =>{
            button.addEventListener("click",()=>{

                let clicked = button.innerText;

                if(clicked === "+" || clicked === "-" || clicked === "*" || clicked === "/" || clicked === "%" ){

                    firstNumber = Number(screen.value);

                    operator = clicked;

                    screen.value = "";

                }else if (clicked === "=" ){

                    secondNumber = Number(screen.value);
                    calculation();

    
                } else if(clicked !== "⇦" && clicked !== "CE" && clicked !=="c") {
                    
                     screen.value += clicked;
                } else if( clicked === "." && screen.value.includes(".")) {
                     screen.value = "two decimal number not allowed ";
                     return;
                    
                
                 
 
            }});
           
         });

    let clear = document.querySelector(".clear");
    clear.addEventListener("click",() => {
        screen.value = "";
        firstNumber = 0;
        secondNumber = 0;
        operator = "";
    });
    let clearScreen = document.querySelector(".clearScreen") ;
    clearScreen.addEventListener("click",() => {
screen.value = "";
    });
    let backspace = document.querySelector  (".backspace");
         backspace.addEventListener("click",() =>{
         
         screen.value = screen.value.slice(0,-1);
         
     } );
 

        