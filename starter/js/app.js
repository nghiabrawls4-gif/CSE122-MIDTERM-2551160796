let cart = [];
const cartCountEl = document.getElementById("cart-count");
const catalogEl = document.getElementById("catalog");
const btnAddToCartEl = document.querySelectorAll(".btn-add-cart");
const btnRemoveFromCartEl = document.getElementById("btn-clear-cart");
const cartTotalEl = document.getElementById("cart-total");
const cartBodyEl = document.getElementById("cart-body");
const checkoutFormEl = document.getElementById("checkout-form");
const orderMessageEl = document.getElementById("order-message");
const phoneRegex = /^0\d{9}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function formMoney(value){
    return Number(value).toLocaleString("vi-VN") +"đ"
}
function renderCart(){
cartCountEl.textContent=cart.reduce((sum,item)=>sum+item.qty,0);
const total = cart.reduce((sum, item)=>sum + item.price * item.qty, 0);
  cartTotalEl.textContent= formMoney(total);
if(cart.length===0){
    cartBodyEl.innerHTML = '<tr><td colspan="5">Giỏ trống</td></tr>';
    cartTotalEl.textContent = "0 đ";
    return;
}let html="";
for(let i=0;i<cart.length;i++){
let item= cart[i];
html+="<tr><td>"+item.name+"</td>"+"<td>"+formMoney(item.price)+"</td>";
html+='<td><button type="button" class="btn btn-sm btn-outline-secondary btn-qty-dec" data-id="'+item.id+'">-</button> '+item.qty+' <button type="button" class="btn btn-sm btn-outline-secondary btn-qty-inc" data-id="'+item.id+'">+</button></td><td>'+formMoney(item.price*item.qty)+'</td><td><button type="button" class="btn btn-sm btn-outline-danger btn-remove" data-id="'+item.id+'">Xóa</button></td></tr>';
}
cartBodyEl.innerHTML = html;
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
cartBodyEl.addEventListener("click",(e)=>{
  const inc=e.target.closest(".btn-qty-inc");
  const dec = e.target.closest(".btn-qty-dec");
  const rem=e.target.closest(".btn-remove");

  if(inc){
    const found=cart.find((item)=>item.id===inc.dataset.id);
    if(found) found.qty+=1;
    renderCart();
  }else if(dec){
  const found = cart.find((item)=>item.id===dec.dataset.id);
  if(found){
  if(found.qty>1)found.qty-=1;
  else cart=cart.filter((item)=>item.id!==found.id);
  renderCart();
  }
  } else if(rem){
    cart=cart.filter((item)=>item.id !== rem.dataset.id);
    renderCart();
  }
});

btnRemoveFromCartEl.addEventListener("click",()=>{
cart=[];renderCart();
});

checkoutFormEl.addEventListener("submit",(e)=>{
e.preventDefault();
const name=document.getElementById("customer-name").value.trim();
const phone = document.getElementById("customer-phone").value.trim();
const email=document.getElementById("customer-email").value.trim();
const en=document.getElementById("error-name");
const ep= document.getElementById("error-phone");
const ee =document.getElementById("error-email");

en.textContent="";ep.textContent="";ee.textContent="";orderMessageEl.textContent="";

if(cart.length===0){
orderMessageEl.style.color="#b91c1c";orderMessageEl.textContent="Giỏ đặt tour đang trống!";
return;
}

let ok=true;
if(name.length<2){en.textContent="Tên >= 2 ký tự."; ok=false;}
if(!phoneRegex.test(phone)){ ep.textContent="SĐT 10 số bắt đầu 0."; ok=false; }
if(!emailRegex.test(email)){ee.textContent="Email sai định dạng.";ok=false;}

if(ok){
orderMessageEl.style.color="#15803d";
orderMessageEl.textContent="Đặt tour thành công!";
checkoutFormEl.reset();cart=[];renderCart();
}
});

renderCart();


