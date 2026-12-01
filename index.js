// 콘솔 탭에 출력
console.log("후츠릿 짱");

// 변수: 값을 저장하는 이름을 가진 공간
let username = "후츠릿 제자";
console.log("username", username)

username = "후츠릿22"; // 재할당
// console.log("🚀 ~ username:", username)


// const vs let
// 자바스크립트에서는 camelCase

const myPhone = ""

// 데이터 타입

// 1. 숫자
const num = 10;

// 2. 문자열
const str = 'Hello world';

//3. boolean (true, false)
const isDarkMode = true;

const text = 'true';

/**
 * null vs undefined
 * - null: 개발자가 의도를 가지고 값을 비운 상태
 * - undefined: 의도하지 않았지만 값이 비워져있는 상태(정의되지 않은 상태)
 */


const empty = null;
// console.log("🚀 ~ empty:", empty)

let userage = undefined; // 변수선언만
// console.log("🚀 ~ userage:", userage)


// 데이터 타입 확인방법




// 미션: str, isDarkMode, empty 변수의 타입을 콘솔에 출력하기

/**
 * 함수: 특정 기능을 수행하도록 만든 코드조각
 */

// 함수 정의, 선언
// function greeting () => {
//   // 실행할 로직 
//   console.log("사용자님, 반갑습니다")
// }

// 함수 실행, 호출
// greeting();
// greetingArrow();

// 미션: calculator 함수 만들기 (1201 + 1127 값이 콘솔에 출력된 함수)

const calculator= () => {
  console.log(1201 + 1127)
  }


calculator();


// parameter (매개변수): 함수를 정의하는 부분에서 받는 변수
const userGreeting = (username) => {
  // 실행할 로직
  console.log(`${username}님, 반갑습니다`)
}


// 미션: 내 이름으로 userGreeting함수 호출해서 콘솔에 출력하기

userGreeting("김기장")
userGreeting("후츠릿 2일차 수업듣고 있음")
userGreeting("자바스크립트 교육")

// 미션: add 함수에서 숫자 2개를 parameter로 받아서 콘솔에 출력하게끔 하기

//const add= (num1, num2) => {
//  console.log(num1 + num2)
//}

//add(3, 5);
//add(7, 77);


const add = (num1, num2) => {
  return num1 + num2
}

const double = () => {
  return num * 2
}

const result = add(22, 33)
console.log("🚀 ~ result:", result)


console.log("🚀 ~ double(result):", double(22))


// 미션: 더치페이 계산기(총액과 인원수를 매개변수로 받아서 한명이 낼 금액을 return하는 함수 완성하기)
// 

// const splitBill = (total, people) => {
//   return total/people
// }

// const splitBill = (num1,num2) => {
//   return num1/num2
//}

const splitBill = (total, people) => {
  return total / people 
}

console.log("🚀 ~ splitBill:", splitBill(36000,3))
console.log("🚀 ~ splitBill:", splitBill(52000,2))


