const COLOR_DATABASE={

OVERSIZED_TSHIRT:[

"black","white","deep_blue","plum","purple_tie_dye","grey_tie_dye","dark_grey","raspberry_red","pink","beige","blue_tie_dye","fern_tie_dye","umber_tie_dye"

]

};





function renderHeavyweightColors(){

    const div=document.getElementById(

        "colorContainer"

    );

    div.innerHTML="";

    COLOR_DATABASE

    .OVERSIZED_TSHIRT

    .forEach(color=>{

        div.innerHTML+=`

<label class="color-item">

<input

type="checkbox"

checked

value="${color}">

${color}

</label>

`;

    });

}







const PRODUCTS = [

{

id:"OVERSIZED_TSHIRT",

name:"Comfort Colors Heavyweight T-Shirt"

},

{

id:"COMFORT_COLORS_SWEATSHIRT",

name:"Comfort Colors Sweatshirt"

},

{

id:"CROP_TOP",

name:"Crop Top"

},

{

id:"MUG",

name:"Ceramic Mug"

},

{

id:"WATER_BOTTLE",

name:"Water Bottle"

}

];




const PRODUCT_COLORS={

OVERSIZED_TSHIRT:[

"black","white","deep_blue","plum","purple_tie_dye","grey_tie_dye","dark_grey","raspberry_red","pink","beige","blue_tie_dye","fern_tie_dye","umber_tie_dye"

],

COMFORT_COLORS_SWEATSHIRT:[

"pepper","blue_jean","light_green","crimson","orchid","grey","white","navy"

],

CROP_TOP:[

"black","pepper","white","ivory","chambray","rose_quartz"

],

MUG:[

"white","black_white","blue_white","red_white","pink_white","yellow_white","orange_white"

],

WATER_BOTTLE:[

"black","navy","red","royal","light_blue","white","dark_green"

]

};




const DEFAULT_PRESET = {

    OVERSIZED_TSHIRT: [

"black","white","deep_blue","plum","purple_tie_dye","grey_tie_dye","dark_grey","raspberry_red","pink","beige","blue_tie_dye","fern_tie_dye","umber_tie_dye"

    ],

    COMFORT_COLORS_SWEATSHIRT: [

"pepper","blue_jean","light_green","crimson","orchid","grey","white","navy"

    ],

    CROP_TOP: [

"black","pepper","white","ivory","chambray","rose_quartz"

    ],

    MUG: [

"white","black_white","blue_white","red_white","pink_white","yellow_white","orange_white"

    ],

    WATER_BOTTLE: [

"black","navy","red","royal","light_blue","white","dark_green"

    ]

};




async function savePreset() {

    await chrome.storage.local.set({

        preset: DEFAULT_PRESET

    });

    console.log("Preset Saved");

}


async function loadPreset() {

    const data = await chrome.storage.local.get(

        "preset"

    );

    return data.preset;

}










async function sendMessage(action, data = {}) {

    const [tab] = await chrome.tabs.query({

        active: true,

        currentWindow: true

    });

    if (!tab) return;

    chrome.tabs.sendMessage(tab.id, {

        action,

        ...data

    });

}





function getSelectedProducts(){

    const products=[];

    document

    .querySelectorAll(

        ".productCheck"

    )

    .forEach(item=>{

        if(item.checked){

            products.push(

                item.dataset.product

            );

        }

    });

    return products;

}



function renderProducts(){

    const div=document.getElementById(

        "productContainer"

    );

    div.innerHTML="";

    PRODUCTS.forEach(product=>{

        const label=document.createElement("label");

        label.innerHTML=`

<input

type="checkbox"

class="productCheck"

data-product="${product.id}"

checked>

${product.name}

`;

        div.appendChild(label);

    });

}







//let currentProduct = "OVERSIZED_TSHIRT";

function showColors(product){

    currentProduct = product;

    const div = document.getElementById(
        "colorContainer"
    );

    div.innerHTML = "";

    const colors = PRODUCT_COLORS[product];

    colors.forEach(color=>{

        const label=document.createElement("label");

        label.innerHTML=`

<input
type="checkbox"
checked
value="${color}">

 ${color}

`;

        div.appendChild(label);

    });

}







document
.getElementById("btnSelectProducts")
.addEventListener(

"click",

async()=>{

    document
    .getElementById("status")
    .textContent="Selecting Products...";

    const products = getSelectedProducts();

await sendMessage(

    "selectProducts",

    {

        products

    }

);

});

document
.getElementById("btnApplyPreset")
.addEventListener(

"click",

async()=>{

    document
    .getElementById("status")
    .textContent="Applying Preset...";



const products = getSelectedProducts();

const colors = getSelectedColors();

await sendMessage(

"applyPreset",

{

products,

colors

}

);





});

document
.getElementById("btnReadPage")
.addEventListener(

"click",

async()=>{

    document
    .getElementById("status")
    .textContent="Reading Page...";

    await sendMessage("readCurrentPage");

});



savePreset();



renderProducts();

showColors(

"OVERSIZED_TSHIRT"

);

document

.getElementById("productContainer")

.addEventListener(

"click",

(event)=>{

    const checkbox=

    event.target;

    if(

        checkbox.dataset.product

    ){

        showColors(

            checkbox.dataset.product

        );

    }

}

);



/*
showColors(

"OVERSIZED_TSHIRT"

);*/



renderHeavyweightColors();

function getSelectedColors(){

    const colors=[];

    document

    .querySelectorAll(

        "#colorContainer input[type='checkbox']"

    )

    .forEach(item=>{

        if(item.checked){

            colors.push(

                item.value

            );

        }

    });

    return colors;

}