export const notice = '';
const changes = [
  ["['2026-12-26','2026-12-28',750,0]", "['2026-12-01','2026-12-28',750,0]"],
  ["['2026-12-29','2027-01-02',0,8490]", "['2026-12-29','2027-01-02',1698,0]"],
  ["['2027-02-05','2027-02-09',0,3500]", "['2027-02-05','2027-02-09',700,0]"],
  [/Date\.parse\('2026-12-26'\)/g, "Date.parse('2026-12-01')"],
  ["const current = new Date(Math.min(minimum,lastNight));", "const current = new Date(Math.min(Math.max(minimum,seasonStart),lastNight));"],
  ["maximumFractionDigits:0", "maximumFractionDigits:2"],
  ["let start = null, end = null, selectionError = '';", "let start = null, end = null, anchor = null, selectionError = '';"],
  [/function quoteStay\(first,last\)\{[\s\S]*?\n\}/, `function quoteStay(first,last){
    let total=0;
    for(let stamp=first;stamp<=last;stamp+=day){
      const offer=offers.find(item=>stamp>=item.a&&stamp<=item.b);
      if(!offer||occupied(stamp))return {error:'O intervalo inclui uma noite indisponível.'};
      total+=offer.rate*100;
    }
    return {total:total/100};
  }`],
  [/function selectNight\(stamp\)\{[\s\S]*?(?=\nfunction renderCalendar)/, `function selectNight(stamp){
    if(stamp<minimum||stamp>lastNight||occupied(stamp))return;
    selectionError='';
    if(anchor===null){anchor=stamp;start=stamp;end=null;renderCalendar(stamp);return;}
    if(stamp===anchor){
      if(end===null){anchor=null;start=null;}else{start=anchor;end=null;}
      renderCalendar(stamp);
      return;
    }
    const from=Math.min(anchor,stamp), to=Math.max(anchor,stamp);
    for(let night=from;night<=to;night+=day){
      if(occupied(night)){
        selectionError='Esse intervalo inclui uma noite indisponível. Escolha outro.';
        renderCalendar(stamp);
        return;
      }
    }
    start=from;end=to;renderCalendar(stamp);
  }`],
  [/  const combo=\$\('comboLabel'\);[\s\S]*?(?=  whatsapp\.hidden)/, `  const combo=$('comboLabel');
  combo.hidden=true;
`],
  ["  summary.textContent+=' · '+currency.format(quote.total)+' em hospedagem';", `  summary.textContent+=' · Total '+currency.format(quote.total);
  if(count===1){
    summary.textContent+=' · Mínimo de 2 noites para solicitar reserva.';
    whatsapp.hidden=true;
    whatsapp.removeAttribute('href');
    return;
  }`],
  ["start=null;end=null;selectionError='';renderCalendar();","start=null;end=null;anchor=null;selectionError='';renderCalendar();"],
  ["Réveillon de 29/12/2026 a 03/01/2027: R$ 8.490 por 5 noites. Carnaval de 05 a 10/02/2027: R$ 3.500 por 5 noites.", "Réveillon de 29/12/2026 a 02/01/2027: R$ 1.698 por noite. Carnaval de 05 a 09/02/2027: R$ 700 por noite."],
  ["Réveillon e Carnaval têm pacotes de 5 noites. ",""],
  ["Preço por noite. Réveillon e Carnaval são pacotes de 5 noites.", "Clique na primeira e na última noite. Para ajustar o total, clique em outra última noite ou em Limpar."]
];
export function reviseCalendar(source){
  let result=source;
  for(const [oldValue,newValue] of changes){
    if(typeof oldValue==='string'?!result.includes(oldValue):!new RegExp(oldValue.source).test(result))throw new Error('Trecho do calendário não encontrado: '+String(oldValue).slice(0,90));
    result=result.replace(oldValue,()=>newValue);
  }
  return result;
}
export const promoStyles = '';
