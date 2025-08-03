let str="";

for(let i=0;i<5;i++){
    for(let j=1;j<5-i;j++){
        str=str+" ";
    }
    for(let j=1;j<=i;j++){
        str=str +i +' ';
    }
    str=str+"\n";
}

console.log(str);
