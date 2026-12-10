
"use strict";
function n(v){var x=parseFloat(String(v).replace(",","."));return isFinite(x)?x:0;}
function fmt(x,d){return x.toLocaleString("pt-BR",{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});}
function ceil(x){return Math.ceil(x-1e-9);}
var CALC={
concreto:function(f){var V=n(f.comp)*n(f.larg)*n(f.esp)/100;var p=String(f.traco).split(":").map(n);var soma=p[0]+p[1]+p[2];
 var seco=1.54*V*(1+n(f.perda)/100);var cimKg=seco*p[0]/soma*1440;var areia=seco*p[1]/soma;var brita=seco*p[2]/soma;var agua=cimKg*0.55;
 return{volume:V,cimentoKg:cimKg,sacos:ceil(cimKg/50),areia:areia,brita:brita,agua:agua,
 html:"Volume de concreto: <b>"+fmt(V)+" m³</b><br>Cimento: <b>"+fmt(cimKg,0)+" kg</b> ("+ceil(cimKg/50)+" sacos de 50 kg)<br>Areia: <b>"+fmt(areia)+" m³</b> · Brita: <b>"+fmt(brita)+" m³</b><br>Água aproximada: <b>"+fmt(agua,0)+" L</b>"};},
"tijolos-blocos":function(f){var dims={baiano:[19,19],bloco:[39,19],comum:[20,10],estrutural:[29,19]}[f.tipo]||[19,19];
 var area=Math.max(0,n(f.comp)*n(f.alt)-n(f.abert));var unit=(dims[0]+n(f.junta))/100*((dims[1]+n(f.junta))/100);
 var qtd=ceil(area/unit*(1+n(f.perda)/100));
 return{area:area,qtd:qtd,html:"Área líquida da parede: <b>"+fmt(area)+" m²</b><br>Peças necessárias: <b>"+qtd.toLocaleString("pt-BR")+" unidades</b> (com "+fmt(n(f.perda),0)+"% de margem)"};},
"piso-revestimento":function(f){var area=n(f.comp)*n(f.larg);var total=area*(1+n(f.perda)/100);
 var pecas=ceil(total/((n(f.peca_c)/100)*(n(f.peca_l)/100)));var caixas=ceil(total/n(f.caixa));
 return{area:area,pecas:pecas,caixas:caixas,html:"Área do ambiente: <b>"+fmt(area)+" m²</b> ("+fmt(total)+" m² com margem)<br>Peças: <b>"+pecas.toLocaleString("pt-BR")+"</b> · Caixas: <b>"+caixas+"</b>"};},
tinta:function(f){var area=Math.max(0,n(f.comp)*n(f.alt)-n(f.abert));
 var litros=area*n(f.demaos)/n(f.rend)*(1+n(f.perda)/100);
 return{area:area,litros:litros,html:"Área líquida: <b>"+fmt(area)+" m²</b><br>Tinta necessária: <b>"+fmt(litros,1)+" L</b> para "+fmt(n(f.demaos),0)+" demãos (com margem)"};},
telhado:function(f){var rend={romana:16,portuguesa:17,francesa:16,americana:12,fibro:0.42}[f.tipo]||16;
 var fator=Math.sqrt(1+Math.pow(n(f.incl)/100,2));var area=n(f.comp)*n(f.larg)*fator;
 var telhas=ceil(area*rend*(1+n(f.perda)/100));
 return{area:area,telhas:telhas,html:"Área inclinada do telhado: <b>"+fmt(area,1)+" m²</b><br>Telhas: <b>"+telhas.toLocaleString("pt-BR")+" unidades</b> (com "+fmt(n(f.perda),0)+"% de margem)"};},
"argamassa-rejunte":function(f){var arg=n(f.area)*n(f.consumo)*(1+n(f.perda)/100);
 var c=n(f.peca_c)/100,l=n(f.peca_l)/100;var juntaM=((c+l)/(c*l));
 var rej=juntaM*(n(f.esp)/1000)*(n(f.junta)/1000)*1600*n(f.area)*(1+n(f.perda)/100);
 return{argamassaKg:arg,sacos:ceil(arg/20),rejunteKg:rej,
 html:"Argamassa colante: <b>"+fmt(arg,0)+" kg</b> ("+ceil(arg/20)+" sacos de 20 kg)<br>Rejunte: <b>"+fmt(rej,1)+" kg</b>"};},
ferragem:function(f){function kgm(d){return d*d/162;}
 var longKg=n(f.nbarras)*n(f.comp)*kgm(n(f.bitola));
 var perim=2*((n(f.secao_b)-5)+(n(f.secao_h)-5))/100+0.10;
 var nEst=Math.floor(n(f.comp)*100/n(f.espac))+1;
 var estKg=nEst*perim*kgm(n(f.estribo));var total=longKg+estKg;
 return{longKg:longKg,estribos:nEst,estKg:estKg,totalKg:total,
 html:"Barras longitudinais: <b>"+fmt(longKg,1)+" kg</b><br>Estribos: <b>"+nEst+" un</b> ("+fmt(estKg,1)+" kg)<br>Peso total estimado: <b>"+fmt(total,1)+" kg</b> de aço<br><small>Estimativa de orçamento. O dimensionamento estrutural é do engenheiro responsável.</small>"};},
escada:function(f){var nEsp=Math.max(1,Math.round(n(f.altura)/n(f.espelho)));
 var espReal=n(f.altura)/nEsp;var blondel=2*espReal+n(f.piso);var compH=(nEsp-1)*n(f.piso)/100;
 return{espelhos:nEsp,espelhoReal:espReal,blondel:blondel,comprimento:compH,
 html:"Espelhos (subidas): <b>"+nEsp+"</b> de <b>"+fmt(espReal,1)+" cm</b><br>Pisos: <b>"+(nEsp-1)+"</b> de "+fmt(n(f.piso),0)+" cm<br>Comprimento horizontal: <b>"+fmt(compH)+" m</b><br>Fórmula de Blondel (2×espelho+piso): <b>"+fmt(blondel,1)+" cm</b> (confortável entre 63 e 65 cm)"};},
"caixa-dagua":function(f){var vol=n(f.pessoas)*n(f.consumo)*n(f.dias);
 var tam=[310,500,750,1000,1500,2000,2500,3000,5000,10000];var sug=tam[tam.length-1];
 for(var i=0;i<tam.length;i++){if(tam[i]>=vol){sug=tam[i];break;}}
 return{volume:vol,sugerida:sug,html:"Volume necessário: <b>"+vol.toLocaleString("pt-BR")+" L</b><br>Caixa comercial indicada: <b>"+sug.toLocaleString("pt-BR")+" L</b>"};},
"orcamento-reforma":function(f){var custo=n(f.custo)>0?n(f.custo):n(f.padrao);
 var base=n(f.area)*custo;var total=base*(1+n(f.imprev)/100);
 function brl(x){return x.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});}
 return{base:base,total:total,min:total*0.85,max:total*1.15,
 html:"Estimativa base: <b>"+brl(base)+"</b><br>Com "+fmt(n(f.imprev),0)+"% de imprevistos: <b>"+brl(total)+"</b><br>Faixa provável: <b>"+brl(total*0.85)+" a "+brl(total*1.15)+"</b>"};}
};
if(typeof document!=="undefined"){
 document.querySelectorAll("form.calc").forEach(function(form){
  function run(ev){if(ev)ev.preventDefault();var data={};
   form.querySelectorAll("[name]").forEach(function(el){data[el.name]=el.value;});
   var fn=CALC[form.getAttribute("data-calc")];var out=form.parentElement.querySelector(".result");
   if(fn&&out){try{out.innerHTML=fn(data).html;}catch(e){out.textContent="Confira os valores informados.";}}}
  form.addEventListener("submit",run);form.addEventListener("input",run);run();
 });
 if("serviceWorker" in navigator){navigator.serviceWorker.register("/sw.js").catch(function(){});}
}
if(typeof module!=="undefined"&&module.exports){module.exports={CALC:CALC};}
if(typeof document!=="undefined"){
 var promptInstalar=null;
 window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();promptInstalar=e;});
 document.querySelectorAll("[data-install-app]").forEach(function(botao){
  botao.addEventListener("click",function(){
   if(promptInstalar){promptInstalar.prompt();promptInstalar.userChoice.then(function(){promptInstalar=null;});return;}
   var d=document.querySelector(".install-dialog");
   if(!d){d=document.createElement("dialog");d.className="install-dialog";
    d.innerHTML="<h2>Instalar o app</h2><p>Android (Chrome): toque em ⋮ e escolha “Instalar app” ou “Adicionar à tela inicial”.</p><p>iPhone (Safari): toque em Compartilhar e escolha “Adicionar à Tela de Início”.</p><button type='button' class='install-dialog-close'>Entendi</button>";
    document.body.appendChild(d);
    d.querySelector(".install-dialog-close").addEventListener("click",function(){d.close();});}
   if(d.showModal)d.showModal();
  });
 });
}
