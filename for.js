//반복문
//**
// *for 문
// * - 세가지 구성요소: 초기화, 반복조건식, 증감식
// */

let i;

for(i=0; i<10; i++){
  console.log(`${i}번째 실행 중`)
}

console.log("i값:",i)
// 예상 마지막 i 값: 10

const animals = ["dog", "cat", "rabbit", "hamster"];
for(i=0; i<animals.length; i++){
  console.log(`${i}번째 동물`)
}

// forEach
const hot = ["강타", "문희준", "이재원", "토니안", "장우혁"]
console.log("🚀 ~ hot:", hot)

//메서드: 함수
hot.forEach((member, i) => {
  console.log(`(${i}번째멤버:${member}) 🤩`)
})
