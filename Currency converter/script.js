let baseUrl = "https://api.currencyapi.com/v3/latest?apikey=cur_live_s4RzpGJ7FPaKb5orW8fqpKmpzu779eQWOb3wyVBs"

const dropDown = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector("#from");
const toCurr = document.querySelector("#to");
const msg = document.querySelector(".msg");


for (const select of dropDown) {
    
    for (curr in countryList) 
        {
            let newOp= document.createElement("option")
            newOp.innerHTML = curr;
            newOp.value = curr;
            if(select.name==="from" && curr==="USD")
                {
                    newOp.selected = "selected";
                } else  if(select.name==="to" && curr==="PKR")
                    {
                        newOp.selected = "selected";
                    }
                    select.append(newOp);
        }

        select.addEventListener("change", (ev)=>{
            updateFlag(ev.target)
        })
      
    }


const updateFlag= (el)=>{
    let curr = el.value;
    // console.log(curr)
    let Countrycode = countryList[curr];
    let newSrc = `https://flagsapi.com/${Countrycode}/flat/64.png`;

    let img = el.parentElement.querySelector("img")
    

    img.src = newSrc;

}

const btn = document.querySelector("button");

btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtValue = amount.value;
    if(amtValue=="" || amtValue<1){
        amtValue = 1;
        amount.value = "1";
    }

    let response = await fetch(baseUrl);
    let data1 = await response.json();
    let fromdollarRef =data1.data[fromCurr.value].value;
    console.log(fromdollarRef)
    let todollarRef = data1.data[toCurr.value].value;
    console.log(todollarRef)
    let changeToNormalValue = (todollarRef/fromdollarRef).toFixed(4);
    let totalAmount = (amtValue*changeToNormalValue).toFixed(2);
    msg.innerHTML = `${amtValue} ${fromCurr.value} = ${totalAmount} ${toCurr.value}`
})
