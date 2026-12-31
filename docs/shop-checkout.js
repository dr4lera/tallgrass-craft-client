(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./shop-core.js'));else root.TallgrassCheckout=factory(root.TallgrassShop);})(typeof globalThis!=='undefined'?globalThis:this,function(shop){
'use strict';
function ready(config,sku){return config?.provider==='tebex'&&config.enabled===true&&config.storeApproved===true&&config.deliveryVerified===true&&typeof config.headlessPublicToken==='string'&&config.headlessPublicToken.length>10&&Number.isSafeInteger(config.packages?.[sku])&&(sku!=='bars-custom'||config.customQuantityVerified===true);}
function trustedCheckout(value){const u=new URL(value);if(u.protocol!=='https:'||u.hostname!=='checkout.tebex.io'||u.username||u.password)throw Error('Tebex returned an unexpected checkout address.');return u.href;}
async function checkout(config,sku,custom,username,returnUrl,fetcher=fetch){
 if(!ready(config,sku))throw Error('Checkout is not open yet. No payment was taken.');
 const order=shop.order(sku,custom,username,false);
 const base='https://headless.tebex.io/api/accounts/'+encodeURIComponent(config.headlessPublicToken);
 async function request(url,body){const response=await fetcher(url,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json',Accept:'application/json'}:{Accept:'application/json'},...(body?{body:JSON.stringify(body)}:{}),credentials:'omit',signal:AbortSignal.timeout(20000)});if(!response.ok)throw Error('Tebex could not prepare this order. Please try again shortly.');return response.json();}
 const store=(await request(base)).data;if(!store||store.disabled||store.currency!=='USD'||!store.supports_usernames)throw Error('The Tebex shop is unavailable. No payment was taken.');
 const pack=(await request(base+'/packages/'+config.packages[sku])).data;
 const unitCents=sku==='bars-custom'?1:order.cents;
 if(!pack||pack.id!==config.packages[sku]||pack.currency!=='USD'||Math.round(Number(pack.base_price)*100)!==unitCents||pack.disable_gifting!==true||pack.type!=='single'||(sku==='bars-custom'&&pack.disable_quantity))throw Error('This package is being updated. Please try again later.');
 const complete=new URL(returnUrl);complete.hash='';complete.search='checkout=returned';
 const cancel=new URL(returnUrl);cancel.hash='';cancel.search='checkout=cancelled';
 const basket=(await request(base+'/baskets',{username:order.recipient,complete_url:complete.href,cancel_url:cancel.href,complete_auto_redirect:true})).data;
 if(!basket||typeof basket.ident!=='string'||!/^[A-Za-z0-9_-]{5,200}$/.test(basket.ident))throw Error('Tebex did not create a valid basket.');
 await request('https://headless.tebex.io/api/baskets/'+encodeURIComponent(basket.ident)+'/packages',{package_id:String(pack.id),quantity:order.quantity});
 const final=(await request(base+'/baskets/'+encodeURIComponent(basket.ident))).data;
 const line=final?.packages?.[0];
 if(final?.complete||final?.currency!=='USD'||final?.packages?.length!==1||line?.id!==pack.id||line?.in_basket?.quantity!==order.quantity||line.in_basket.gift_username||line.in_basket.gift_username_id||final?.username?.toLowerCase()!==order.recipient.toLowerCase()||Math.round(Number(final.base_price)*100)!==order.cents)throw Error('The checkout does not match your selection. No payment was taken.');
 return trustedCheckout(final.links?.checkout);
}
return{ready,trustedCheckout,checkout};
});
