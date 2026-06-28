function wait(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

async function clickSelectProducts(){

    const btn=document.querySelector(

        "#select-marketplace-button-original"

    );

    if(!btn){

        alert("Select Products button not found.");

        return;

    }

    btn.click();

}




async function selectProducts(PRODUCTS) {


    console.log("Selecting products...");


    await wait(800);

    for (const product of PRODUCTS) {

        console.log("Selecting:", product);

        const checkbox = document.querySelector(

            `.${product}-US`

        );

        if (!checkbox) {

            console.log(product + " not found");

            continue;

        }

        const input = checkbox.querySelector("input");

        if (input && !input.checked) {

            checkbox.click();

            console.log(product + " selected");

            await wait(200);

        }

    }

}




async function clickContinue() {

    const btn = document.querySelector(

        ".btn.btn-primary.btn-submit"

    );

    if (!btn) {

        alert("Continue button not found");

        return;

    }

    btn.click();

    console.log("Continue Clicked");

    await wait(1500);

}





async function openProduct(product) {

    const btn = document.querySelector(
        `.${product}-edit-btn`
    );

    if (!btn) {

        console.log(product + " Edit button not found");

        return false;

    }

    btn.click();

    console.log(product + " Opened");

    await wait(1500);

    return true;

}




async function selectColors(colors) {

    for (const color of colors) {

        const checkbox = document.querySelector(
            `.${color}-checkbox`
        );

        if (!checkbox) {

            console.log(color + " not found");

            continue;

        }

        const input = checkbox.querySelector("input");

        if (input && !input.checked) {

            checkbox.click();

            console.log(color + " selected");

            await wait(300);

        }

    }

}



async function closeProduct(product) {

    const btn = document.querySelector(
        `.${product}-edit-btn`
    );

    if (!btn)
        return;

    btn.click();

    console.log(product + " Closed");

    await wait(800);

}




async function applyPreset(PRODUCTS,COLORS){

    for(const product of PRODUCTS){

        await openProduct(product);

        await selectColors(COLORS);

        await closeProduct(product);

    }

}






chrome.runtime.onMessage.addListener(

async(message)=>{

    switch(message.action){

case "selectProducts":


console.log("SelectProducts Message:", message.products);

    await clickSelectProducts();

    await selectProducts(

        message.products

    );

    await clickContinue();

break;



case "applyPreset":


console.log("Preset:", message.preset);
console.log("Products:", message.products);

await applyPreset(

message.products,

message.colors

);

break;

    }

});