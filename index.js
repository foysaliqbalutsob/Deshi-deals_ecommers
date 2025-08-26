function getElement(id){
    const element = document.getElementById(id);
    return element;

}

const btns = document.getElementsByClassName('card-btn');

for(let button of btns){
    button.addEventListener('click', function(){
        const productImg =button.parentNode.parentNode.childNodes[1].childNodes[1];

        const productTitle = button.parentNode.parentNode.childNodes[3].childNodes[5].childNodes[0];
        const productPrice = button.parentNode.parentNode.childNodes[3].childNodes[7].childNodes[1].childNodes[0].nodeValue.trim();
        // const productPrice = button.parentNode.parentNode.childNodes[3].childNodes[7].childNodes[1].childNodes[1];
        console.log(productImg,productTitle,productPrice);
        

        const totalPrice = getElement("total-price");
        
        // add price

        console.log(totalPrice.innerText);
        const finalPrice = parseInt(productPrice) + parseInt(totalPrice.innerText);
        console.log(Number(productPrice));
        console.log(finalPrice);
        totalPrice.innerText = finalPrice;

        const totalItems = getElement("total-items");
        totalItems.innerText = parseInt(totalItems.innerText) + 1;

        if(productPrice > 200){
           const discount = getElement('discount');
           const getDiscount = parseInt(totalPrice.innerText) *0.2;
           console.log(getDiscount);
              discount.innerText = getDiscount;
        }



        const cartItems = getElement("cart-items");

const newCart = document.createElement("div");

newCart.innerHTML = 
                    `<div class="rounded-[13px] bg-[rgba(244,241,241,1)] mb-3"> 
                        <div class="p-5 flex justify-between items-center">
                            <img src="${productImg.src}" alt="" class="h-12 w-12">
                            <div>
                                <h1>${productTitle}</h1>
                                <p><span>${productPrice} TK</span></p>
                            </div>
                        </div>
                    </div>

                    `;


cartItems.append(newCart);                   








    });
}



document.getElementById('reset-cart').addEventListener('click', function(){

    const totalPrice = getElement("total-price");
    const totalItems = getElement("total-items");
    const discount = getElement("discount");



    totalPrice.innerText = 0;
    totalItems.innerText = 0;
   discount.innerText = 0;
}
);

// const Price1 = getElement('price-1');
// console.log(Price1.innerText);
// const Price2 = getElement('price-2');
// console.log(Price2.innerText);
// const Price3 = getElement('price-3');
// console.log(Price3.innerText);



// // heading access




// // cart item clone

// const mainPrice = getElement('total-price');
// console.log(mainPrice.innerText);

// const finalTotal = getElement('total-items');
// console.log(finalTotal.innerText);

// const finalDiscount = getElement('discount');
// console.log(finalDiscount.innerText);




// // button-1
// document.getElementById('buy-now-btn-1').addEventListener('click',
//     function(){

//         console.log('clicked')
//         const price1ParseInt = (parseInt(Price1.innerText));
//         const  mainPriceParseInt = (parseInt(mainPrice.innerText));
//         const totalPrice = price1ParseInt + mainPriceParseInt;
        
//         mainPrice.innerText = totalPrice;
//         const finalTotalParseInt =parseInt(finalTotal.innerText);
//         finalTotal.innerText = finalTotalParseInt + 1;

//         const finalDiscountParseInt = parseInt(finalDiscount.innerText);
        

//         if(price1ParseInt > 200){
//             finalDiscount.innerText = totalPrice * 0.2;
//         }


//         // append in a div as a buy Element


//         const newDiv = document.createElement('div');
//         newDiv.innerHTML = `
//             <div class="rounded-[13px] bg-[rgba(244,241,241,1)] mb-3"> 
//                 <div class="p-5 flex justify-between items-center">
//                     <img src="./assets/kitchen-1.png" alt="" class="h-12 w-12">
//                     <div>
//                         <h1>K. Accessories</h1>
//                         <p><span>${price1ParseInt} TK</span></p>
//                     </div>
//                 </div>
//             </div>
//         `;

//         document.getElementById('cart-items').append(newDiv);






       



        



//     }

// );
// // button-2

// document.getElementById('buy-now-btn-2').addEventListener('click',
//     function (){

//         console.log('clicked')
//         const price2ParseInt = (parseInt(Price2.innerText));
//         const  mainPriceParseInt = (parseInt(mainPrice.innerText));
//         const totalPrice = price2ParseInt + mainPriceParseInt;
        
//         mainPrice.innerText = totalPrice;
//         const finalTotalParseInt =parseInt(finalTotal.innerText);
//         finalTotal.innerText = finalTotalParseInt + 1;

//         const finalDiscountParseInt = parseInt(finalDiscount.innerText);
        

//         if(price2ParseInt > 200){
//             finalDiscount.innerText = totalPrice * 0.2;
//         }




//          const newDiv = document.createElement('div');
//         newDiv.innerHTML = `
//             <div class="rounded-[13px] bg-[rgba(244,241,241,1)] mb-3"> 
//                 <div class="p-5 flex justify-between items-center">
//                     <img src="./assets/kitchen-2.png" alt="" class="h-12 w-12">
//                     <div>
//                         <h1>K. Accessories</h1>
//                         <p><span>${price2ParseInt} TK</span></p>
//                     </div>
//                 </div>
//             </div>
//         `;

//         document.getElementById('cart-items').append(newDiv);



//     }
// );


// // button - 3

// document.getElementById('buy-now-btn-3').addEventListener('click',
//     function (){

//         console.log('clicked')
//         const price3ParseInt = (parseInt(Price3.innerText));
//         const  mainPriceParseInt = (parseInt(mainPrice.innerText));
//         const totalPrice = price3ParseInt + mainPriceParseInt;
        
//         mainPrice.innerText = totalPrice;
//         const finalTotalParseInt =parseInt(finalTotal.innerText);
//         finalTotal.innerText = finalTotalParseInt + 1;

//         const finalDiscountParseInt = parseInt(finalDiscount.innerText);
        

//         if(price3ParseInt > 200){
//             finalDiscount.innerText = totalPrice * 0.2;
//         }



//         const newDiv = document.createElement('div');
//         newDiv.innerHTML = `
//             <div class="rounded-[13px] bg-[rgba(244,241,241,1)] mb-3"> 
//                 <div class="p-5 flex justify-between items-center">
//                     <img src="./assets/kitchen-3.png" alt="" class="h-12 w-12">
//                     <div>
//                         <h1>K. Accessories</h1>
//                         <p><span>${price3ParseInt} TK</span></p>
//                     </div>
//                 </div>
//             </div>
//         `;

//         document.getElementById('cart-items').append(newDiv);



//     }
// );


















document.getElementById('reset-cart').addEventListener('click', function(){
    mainPrice.innerText = 0;
    finalTotal.innerText = 0;
   finalDiscount.innerText = 0;

}
);