let thoitrangnam = 
[
    {
    id:1,
    ten: "Ao thun",
    gia: 200000,
    image: "D:\\VNUK\\Advanced Web\\test\\image\\men shirt.jpg"
},
{
    id:2,
    ten: "Quan jean",
    gia: 300000,
    image: "D:\\VNUK\\Advanced Web\\test\\image\\men jean.jpg"
},
    {
    id:3,
    ten: "Giay",
    gia: 400000,
    image: "D:\\VNUK\\Advanced Web\\test\\image\\men shoes.jpg"
}
]

let thoitrangnu =[
    {
    id:1,
    ten: "Ao thun",
    gia: 250000,
    image: "D:\\VNUK\\Advanced Web\\test\\image\\women shirt.jpg"

},
    {
    id:2,
    ten: "Quan jean",
    gia: 350000,
    image: "D:\\VNUK\\Advanced Web\\test\\image\\women jean.jpg"
    },
    {
    id:3,
    ten: "Giay",
    gia: 450000,
    image: "D:\\VNUK\\Advanced Web\\test\\image\\women_shoes.jpg"
    }
]
function listProducts() {
    for (let i = 0; i <= thoitrangnam.length - 1; i++) {
        var demo = '<div class="col-4">';
        demo += '<div class="card" style="width: 18rem;">';
        demo += '<img src="' + thoitrangnam[i].image + '" class="card-img-top" style="height:400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + thoitrangnam[i].ten + '</h5>';
        demo += '<p class="card-text">' + thoitrangnam[i].gia + '</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt mua</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';

        console.log(demo);
        document.getElementById("thoitrangnam").innerHTML += demo;
    }

    for (let i = 0; i <= thoitrangnu.length - 1; i++) {
        var demo = '<div class="col-4   ">';
        demo += '<div class="card" style="width: 18rem;">';
        demo += '<img src="' + thoitrangnu[i].image + '" class="card-img-top" style="height:400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + thoitrangnu[i].ten + '</h5>';
        demo += '<p class="card-text">' + thoitrangnu[i].gia + '</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt mua</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';

        console.log(demo);
        document.getElementById("thoitrangnu").innerHTML += demo;
    }
}

function oder() {
    alert("thank you for your order");
}
