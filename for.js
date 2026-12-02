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

// 자주 사용되는 배열함수
//  map: 기존배열을 조작하여 새로운 배열 리턴

const receneMembers = ["wony", "liv", "minami", "may", "zena"]

const emojiMembers = receneMembers.map((member) => `${member}😘`
)
console.log("🚀 ~ receneMembers:", receneMembers)
console.log("🚀 ~ emojiMembers:", emojiMembers)

//filter: 배열안 요소 중 특정 조건을 만족하는 요소들을 묵어서 새로운 배열로 리턴

// 이름이 4글자 이상인 멤버만 필터링
const filteredMembers = receneMembers.filter((member) => member.length >= 10)
console.log("🚀 ~ filteredMembers:", filteredMembers)

//find: 배열안 요소 중 특정조건 만족하는 요소 리턴/
// 없으면 undefined 리턴

const findMember = receneMembers.find((member) => member.length >=4)
console.log("🚀 ~ findMember:", findMember)


/**
 * some/every: 배열안 요소 중 특정 조건 만족하는 요소 있는지 여부 리턴
 *  - some: 배열 요소 중 하나라도 조건 만족 시 true, 그렇지 않으면 false 리턴
 *  - every: 배열 모든 요소가 조건 만족해야 true, 그렇지 않으면 false 리턴
 */

const someMember = receneMembers.some((member) => member.length >=4)
console.log("🚀 ~ someMember:", someMember)

const everyMember = receneMembers.every((member) => member.length >=4)
console.log("🚀 ~ everyMember:", everyMember)


// spread syntax: 배열이나 객체를 개별 요소로 분해하거나 결합할 때 사용

// 배열 복사, 배열 값 추가
const copyReceneMembers = ["후츠릿", ...receneMembers]
console.log("원본", receneMembers)
console.log("🚀 ~ copyReceneMembers:", copyReceneMembers)

// 배열 결합
const allArr = [...animals, ...receneMembers]
const bundleArr = [animals, receneMembers]
console.log("🚀 ~ bundleArr:", bundleArr)
console.log("🚀 ~ allArr:", allArr)


const users = [{
  username: "wony",
  userage: 20
}]

users.filter(user => user.username === "woney1")