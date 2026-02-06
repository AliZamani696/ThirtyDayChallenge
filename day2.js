
let sum =0n;
const limit = 609000n;
let i = 0;
for (i;i<limit;i++){
    if(i%2 != 0){
        sum += BigInt(i) * BigInt(i)
    }
}
console.log(sum.toString())
