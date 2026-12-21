let cart = [];
const cartCountEl = document.getElementById("cart-count");
const catalogEl = document.getElementById("catalog");
const btnAddToCartEl = document.querySelectorAll(".btn-add-cart");
const btnRemoveFromCartEl = document.getElementById("btn-clear-cart");
const cartTotalEl = document.getElementById("total-price");
const cartBodyEl = document.getElementById("cart-body");
const checkoutFormEl = document.getElementById("checkout-form");
const orderMessageEl = document.getElementById("order-message");
function formMoney(value){
    return Number(value).toLocaleString("vi-VN"),+"đ"
}
function renderCart(){
cartCountEl.textContent=cart.reduce((sum,item)=>sum+item.qty,0);
const total = cart.reduce((sum, item)=>sum + item.price * item.qty, 0);
  totalEl.textContent= formatMoney(total);
if(cart.length===0){
    cartBodyEl.innerHTML = '<tr><td colspan="5">Giỏ trống</td></tr>';
    cartTotalEl.textContent = "0 đ";
    return;
}let html="";
for(let i=0;i<cart.length;i++){
let item= cart[i];
html+="<tr><td>"+item.name+"</td>"+"<td>"+formatMoney(item.price)+"</td>";
html+='<td><button type="button" class="btn btn-sm btn-outline-secondary btn-qty-dec" data-id="'+item.id+'">-</button> '+item.qty+' <button type="button" class="btn btn-sm btn-outline-secondary btn-qty-inc" data-id="'+item.id+'">+</button></td><td>'+formatMoney(item.price*item.qty)+'</td><td><button type="button" class="btn btn-sm btn-outline-danger btn-remove" data-id="'+item.id+'">Xóa</button></td></tr>';
}
cartBody.innerHTML = html;
}

document.querySelectorAll(".btn-add-cart").forEach((btn)=>{
btn.addEventListener("click",()=>{
const id=btn.dataset.id;
const name =btn.dataset.name;
const price= Number(btn.dataset.price);
const found=cart.find((item)=>item.id===id);

if(found)found.qty+=1;
else cart.push({id,name,price,qty:1});

renderCart();
});
});


