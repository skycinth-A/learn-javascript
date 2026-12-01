// 배열: 순서를 가진 데이터들의 집합
const daysOfWeek = [ "월요일", "화요일", "수요일", "목요일", "금요일","토요일", "일요일"];
console.log("🚀 ~ daysOfWeek:", daysOfWeek)

const today = daysOfWeek[1]
console.log("🚀 ~ today:", today)

const agentList = ["claud", "chatgpt", "gemini", "canva", "antigravity", "hermes","openclaw", "pickle"]
console.log("🚀 ~ agentList :", agentList )

// const agent = agentList[6]
// console.log("🚀 ~ agent:", agent)
// 미션: pickle 뽑아와서 콘솔에 찍기

console.log("🚀 ~ agentList :", agentList[agentList.length -1] )

// 객체: key-value로 이루어진 속성들의 묶음
const player = {
  name: "페이커",
  level: 100,
  tier: "챌린져"
}

// 플레이어 티어 가져오기
const playerTier = player.tier
console.log("🚀 ~ playerTier:", playerTier)

for(let i=0; i >10; i++){console.log(i, '번째실행')}