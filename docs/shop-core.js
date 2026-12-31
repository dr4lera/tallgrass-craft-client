(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TallgrassShop=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const bundles=Object.freeze([
 Object.freeze({sku:'bars-1000',bars:1000,cents:1000,discount:0,label:'A fresh start'}),
 Object.freeze({sku:'bars-2500',bars:2500,cents:2250,discount:10,label:'A little extra'}),
 Object.freeze({sku:'bars-5000',bars:5000,cents:4000,discount:20,label:'Make some plans'}),
 Object.freeze({sku:'bars-10000',bars:10000,cents:7500,discount:25,label:'The big adventure'})
]);
const CUSTOM_MIN=100,CUSTOM_MAX=100000;
function customQuote(value){if(typeof value==='string'){if(!/^[0-9]{1,6}$/.test(value))throw Error('Enter a whole number of Gold Bars.');value=Number(value);}if(!Number.isSafeInteger(value)||value<CUSTOM_MIN||value>CUSTOM_MAX)throw Error('Choose 100–100,000 Gold Bars.');return{sku:'bars-custom',bars:value,cents:value,discount:0,quantity:value};}
function order(sku,custom,recipient,isGift){const item=sku==='bars-custom'?customQuote(custom):bundles.find(b=>b.sku===sku);if(!item)throw Error('Choose a Gold Bar bundle.');if(typeof recipient!=='string'||!/^[A-Za-z0-9_]{3,16}$/.test(recipient.trim()))throw Error('Enter the recipient’s Minecraft Java username (3–16 letters, numbers or underscores).');if(typeof isGift!=='boolean')throw Error('Choose who the bars are for.');return{...item,quantity:sku==='bars-custom'?item.quantity:1,recipient:recipient.trim(),isGift,currency:'USD'};}
function money(cents){if(!Number.isSafeInteger(cents)||cents<0)throw Error('Invalid price');return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);}
return{bundles,customQuote,order,money,CUSTOM_MIN,CUSTOM_MAX};
});
