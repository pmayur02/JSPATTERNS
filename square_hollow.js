// let str=""
// for(let i=0;i<5;i++){
//     for(let j=0;j<5;j++){
//        str =str + "*";
//     }
//     str=str +'\n';
// }
// console.log(str);

let str="";
for(let i=0;i<5;i++){
    for(let j=0;j<5;j++){
        if(i==0 || i==4 || j==0 || j==4){
            str=str + "* ";
        }
        else{
            str=str + "  "
        }
    }
    str=str+ "\n"
}
console.log(str);
