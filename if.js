// 조건문: 특정 조건에 따라 프로그램이 다르게 동작
// 조건식: boolean타입만 가능

const score = 60;


if (score >= 60) {
  //60점 이상인 경우
  console.log("😊합격")
  
  //90점 이상인 경우
  if(score >= 90){
    console.log("수석")
  }
} else {

  //조건식이 false인경우 실행할 로직
  console.log("😒불합격")
}

// 삼항 연산자 변환
score >= 60 ? console.log("😊합격") : console.log("😒불합격")


const hp = 90;
// // 티어: 아이언 -> 브론즈 -> 실버 -> 골드-> 플래티넘 -> 에메랄드 -> 다이아몬드 -> 마스터 ->
// 그랜드마스터 -> 챌린저

let tier; 

if(hp >= 90) {
  tier = "챌린저"
} else if (hp >= 80) {
  tier = "다이아몬드"
} else if (hp >= 70) {
  tier = "골드"
} else {
  tier = "아이언"
} 

console.log("🚀 ~ tier:", tier)

// 미션: 킬수(kills) 10킬 이상 "😎캐리", 아니면 "🐶다음판 화이팅"
//return 하는 함수

const rateGames = (kills) => {

if (kills >= 10){
  return "😎캐리"
} else {
  return "🐶다음판 화이팅"
  } 
}

console.log(rateGames(11));
console.log(rateGames(20));

// 비교 연산자
console.log(10 == "10") // 값만 비교
console.log(10 === "10") // 데이터 타입까지 비교
console.log(10 != 10) // false
console.log(10 !== "10") // true

/**
 * 자바스크립트에서 false로 간주
 * - 0
 * - ""
 * - null
 * - underfined
 * */


const userInput = "";

if (!userInput) {
  // 사용자 입력값이 없는 경우
}
console.log("값이 비어있습니다. 입력해주세요")

const mon = "월요일"
const tue = "화요일";



console.log("조건문 끝!")