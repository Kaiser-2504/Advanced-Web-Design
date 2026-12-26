function sum2(){
    let mang = [3,7,2,8,10];
    let tong = 0;
    let tongle = 0;
    let tongchan = 0;
    for (let i = 0; i < mang.length; i++){
        tong += mang[i];
        if (mang[i]%2 == 0){
            tongchan += mang[i];
        }        
        else{
            tongle += mang[i];
        }
        if (mang[i] == 6){
            console.log("Tim thay so 6 trong mang");
        }
    }
    console.log(tong);
    console.log(tongle);
    console.log(tongchan);
}
sum2();