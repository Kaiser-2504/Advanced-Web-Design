function sum1(){
    let tong = 0;
    let tongle = 0;
    let tongchan = 0;
    for (let i=0; i<=5; i++){
        tong += i;
        if (i%2 == 0){
            tongchan += i;
        }        
        else{
            tongle += i;
        }
    }
    console.log(tong);
    console.log(tongchan);
    console.log(tongle);
}
sum1();

