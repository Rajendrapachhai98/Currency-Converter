const base_url="https://latest.currency-api.pages.dev/v1/currencies";
let dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for(let select of dropdowns){
    for(Cur_code in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=Cur_code;
        newOption.value=Cur_code;
        if(select.name==="from"&& Cur_code==="USD"){
            newOption.selected="selected";
        }
        if(select.name==="to"&& Cur_code==="NPR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        up_flag(evt.target);
    })
}


const up_flag=(element)=>{
    let Cur_code=element.value;
    let country_code=countryList[Cur_code];
    let newSrc=`https://flagsapi.com/${country_code}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;

}
btn.addEventListener("click",async(evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    let amtval=amount.value;
    console.log(amtval);
    if(amtval===""||amtval<1){
        amtval=1;
        amount.value="1";
    }
    // console.log(fromCurr.value,toCurr.value);
   const url=`${base_url}/${fromCurr.value.toLowerCase()}.json`;
    let response=await fetch(url);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalamt=amtval*rate;
    msg.innerText=`${amtval} ${fromCurr.value}=${finalamt} ${toCurr.value}`;
    console.log(rate);
})