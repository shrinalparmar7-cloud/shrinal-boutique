const products = [
  {id:1,name:"Blush Bloom Kurti",category:"Kurtis",price:899,tag:"Everyday favourite"},
  {id:2,name:"The Sunday Co-ord",category:"Co-ord Sets",price:1299,tag:"Easy and effortless"},
  {id:3,name:"Rose Garden Dress",category:"Dresses",price:1499,tag:"A little occasion-ready"},
  {id:4,name:"Ivory Charm Kurti",category:"Kurtis",price:999,tag:"Soft, timeless style"},
  {id:5,name:"Terracotta Co-ord",category:"Co-ord Sets",price:1399,tag:"Made for your plans"},
  {id:6,name:"Evening Muse Dress",category:"Dresses",price:1699,tag:"Your special-day edit"}
];
let activeFilter = "All";
let cart = [];
const grid = document.getElementById("productGrid");
const search = document.getElementById("searchInput");

function renderProducts(){
  const term = search.value.trim().toLowerCase();
  const visible = products.filter(p => (activeFilter==="All" || p.category===activeFilter) && (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)));
  grid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-art" aria-label="${p.name} sample product artwork">${p.category==="Kurtis"?"KURTI":p.category==="Dresses"?"DRESS":"CO-ORD"}</div>
      <div class="product-info"><h3>${p.name}</h3><div class="product-meta">${p.category} · ${p.tag}</div>
        <div class="product-bottom"><strong>₹${p.price.toLocaleString("en-IN")}</strong><button class="add-button" data-add="${p.id}">Add to bag</button></div>
      </div>
    </article>`).join("") : "<p>No styles found. Try another search.</p>";
}
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelector(".filter.active").classList.remove("active");
  btn.classList.add("active"); activeFilter=btn.dataset.filter; renderProducts();
}));
search.addEventListener("input",renderProducts);
grid.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;cart.push(products.find(p=>p.id===id));updateCart();});
function updateCart(){
  document.getElementById("cartCount").textContent=cart.length;
  document.getElementById("cartItems").innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-row"><span>${p.name}</span><span>₹${p.price.toLocaleString("en-IN")} <button aria-label="Remove ${p.name}" data-remove="${i}">×</button></span></div>`).join(""):"<p>Your bag is empty.</p>";
  document.getElementById("cartTotal").textContent="Total: ₹"+cart.reduce((sum,p)=>sum+p.price,0).toLocaleString("en-IN");
}
document.getElementById("cartItems").addEventListener("click",e=>{const i=e.target.dataset.remove;if(i===undefined)return;cart.splice(Number(i),1);updateCart();});
const dialog=document.getElementById("cartDialog");
document.getElementById("cartButton").addEventListener("click",()=>dialog.showModal());
document.getElementById("closeCart").addEventListener("click",()=>dialog.close());
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();