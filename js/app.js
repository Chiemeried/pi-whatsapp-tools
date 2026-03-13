const Pi = window.Pi

Pi.init({ version: "2.0" })

async function payAndGenerate(){

let payment = await Pi.createPayment({

amount:1.00,

memo:"Generate WhatsApp Link"

})

if(payment){

generateLink()

}

}

function generateLink(){

let number=document.getElementById("number").value
let message=document.getElementById("message").value

message=encodeURIComponent(message)

let link=`https://wa.me/${number}?text=${message}`

document.getElementById("resultLink").value=link

}

function copyLink(){

let link=document.getElementById("resultLink")

link.select()

document.execCommand("copy")

alert("Copied!")

}

function generateQR(){

let link=document.getElementById("resultLink").value

document.getElementById("qrcode").innerHTML=""

new QRCode(document.getElementById("qrcode"),{

text:link,
width:200,
height:200

})

}
