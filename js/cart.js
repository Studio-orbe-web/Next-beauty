/* ============================================================
   NEXT BEAUTY — Panier (JavaScript)
   Panier fonctionnel avec persistance localStorage.
   ============================================================ */

const NB_CURRENCY = "€";
const NB_SHIPPING_THRESHOLD = 49;   // livraison offerte dès 49 €
const NB_SHIPPING_COST = 4.90;      // frais de port sinon

/* Catalogue produits (source unique de vérité) */
const NB_PRODUCTS = {
  pack: {
    id: "pack",
    name: "Le Coffret Next Beauty",
    weight: "Coffret duo · 120 g + 200 g",
    price: 64.90,
    tag: "Coffret signature",
    short: "Le rituel complet — éclat et hydratation réunis dans un écrin.",
    image: "images/pack.jpg",
    thumb: "images/pack-square.jpg",
    url: "coffret.html"
  }
};

/* ---------- Stockage ---------- */
function nbGetCart(){
  try{ return JSON.parse(localStorage.getItem("nb_cart")) || {}; }
  catch(e){ return {}; }
}
function nbSaveCart(cart){
  localStorage.setItem("nb_cart", JSON.stringify(cart));
  nbUpdateCount();
}

/* ---------- Actions ---------- */
function nbAddToCart(id, qty){
  qty = parseInt(qty) || 1;
  if(!NB_PRODUCTS[id]) return;
  const cart = nbGetCart();
  cart[id] = (cart[id] || 0) + qty;
  nbSaveCart(cart);
  nbToast(`${NB_PRODUCTS[id].name} ajouté au panier`);
  nbRenderCartPage();
}
function nbSetQty(id, qty){
  const cart = nbGetCart();
  qty = parseInt(qty);
  if(!qty || qty < 1){ delete cart[id]; }
  else { cart[id] = qty; }
  nbSaveCart(cart);
  nbRenderCartPage();
}
function nbRemove(id){
  const cart = nbGetCart();
  delete cart[id];
  nbSaveCart(cart);
  nbRenderCartPage();
}

/* ---------- Totaux ---------- */
function nbTotals(){
  const cart = nbGetCart();
  let count = 0, subtotal = 0;
  for(const id in cart){
    if(!NB_PRODUCTS[id]) continue;
    count += cart[id];
    subtotal += cart[id] * NB_PRODUCTS[id].price;
  }
  const shipping = (subtotal === 0 || subtotal >= NB_SHIPPING_THRESHOLD) ? 0 : NB_SHIPPING_COST;
  return { count, subtotal, shipping, total: subtotal + shipping };
}
function nbFmt(v){
  return v.toFixed(2).replace(".", ",") + " " + NB_CURRENCY;
}

/* ---------- Compteur (header) ---------- */
function nbUpdateCount(){
  const { count } = nbTotals();
  document.querySelectorAll(".cart-count").forEach(el=>{
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

/* ---------- Rendu de la page panier ---------- */
function nbRenderCartPage(){
  const wrap = document.getElementById("cart-root");
  if(!wrap) return;
  const cart = nbGetCart();
  const ids = Object.keys(cart).filter(id => NB_PRODUCTS[id]);

  if(ids.length === 0){
    wrap.innerHTML = `
      <div class="cart-empty">
        <div class="em">◇</div>
        <h2 style="margin:.6rem 0">Votre panier est vide</h2>
        <p class="muted" style="margin-bottom:1.4rem">Découvrez nos soins visage et laissez-vous tenter.</p>
        <a class="btn btn-primary" href="boutique.html">Voir la boutique</a>
      </div>`;
    return;
  }

  const t = nbTotals();
  const itemsHtml = ids.map(id=>{
    const p = NB_PRODUCTS[id];
    const q = cart[id];
    return `
    <div class="cart-item">
      <div class="thumb">
        <img src="${p.thumb || p.image}" alt="${p.name}" onerror="this.style.display='none';this.parentNode.innerHTML='<span style=\\'color:#EBA9C0;font-weight:400;letter-spacing:1.5px;font-size:.72rem\\'>${p.name}</span>'">
      </div>
      <div>
        <h4>${p.name}</h4>
        <div class="muted" style="font-size:.85rem">${p.weight}</div>
        <div class="ci-price">${nbFmt(p.price)}</div>
        <button class="remove" onclick="nbRemove('${id}')">Retirer</button>
      </div>
      <div class="ci-right">
        <div class="qty">
          <button aria-label="Diminuer" onclick="nbSetQty('${id}', ${q-1})">−</button>
          <input type="text" value="${q}" onchange="nbSetQty('${id}', this.value)" aria-label="Quantité">
          <button aria-label="Augmenter" onclick="nbSetQty('${id}', ${q+1})">+</button>
        </div>
        <strong>${nbFmt(p.price * q)}</strong>
      </div>
    </div>`;
  }).join("");

  const shipLine = t.shipping === 0
    ? `<span style="color:var(--ok);font-weight:600">Offerte</span>`
    : nbFmt(t.shipping);
  const remaining = NB_SHIPPING_THRESHOLD - t.subtotal;
  const freeShipMsg = (t.subtotal > 0 && t.subtotal < NB_SHIPPING_THRESHOLD)
    ? `<p class="cart-note">Plus que <strong>${nbFmt(remaining)}</strong> pour bénéficier de la livraison offerte</p>`
    : "";

  wrap.innerHTML = `
    <div class="cart-wrap">
      <div class="cart-items">${itemsHtml}</div>
      <aside class="summary">
        <h3>Récapitulatif</h3>
        <div class="summary-row"><span>Sous-total</span><span>${nbFmt(t.subtotal)}</span></div>
        <div class="summary-row"><span>Livraison</span><span>${shipLine}</span></div>
        <div class="summary-row total"><span>Total</span><span>${nbFmt(t.total)}</span></div>
        ${freeShipMsg}
        <button class="btn btn-primary btn-block" style="margin-top:1.2rem" onclick="nbCheckout()">Passer la commande</button>
        <a class="btn btn-outline btn-block" style="margin-top:.7rem" href="boutique.html">Continuer mes achats</a>
        <p class="cart-note">Paiement 100% sécurisé · TVA incluse</p>
      </aside>
    </div>`;
}

function nbCheckout(){
  nbToast("Merci — la commande en ligne sera bientôt disponible");
}

/* ---------- Toast ---------- */
let nbToastTimer;
function nbToast(msg){
  let el = document.getElementById("nb-toast");
  if(!el){
    el = document.createElement("div");
    el.id = "nb-toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.innerHTML = `<span class="ok">✓</span> ${msg}`;
  el.classList.add("show");
  clearTimeout(nbToastTimer);
  nbToastTimer = setTimeout(()=> el.classList.remove("show"), 2600);
}

/* ---------- Menu mobile ---------- */
function nbToggleMenu(){
  const links = document.getElementById("nav-links");
  if(links) links.classList.toggle("open");
}

/* ---------- Fiche produit : sélecteur de quantité ---------- */
function nbQtyStep(delta){
  const input = document.getElementById("pd-qty");
  if(!input) return;
  let v = (parseInt(input.value) || 1) + delta;
  if(v < 1) v = 1;
  input.value = v;
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", ()=>{
  nbUpdateCount();
  nbRenderCartPage();
});
