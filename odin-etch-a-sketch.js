const container = document.querySelector("#container");


for (i = 0; i < 256; i++) {
const square = document.createElement("div");
square.classList.add("square");
container.appendChild(square);
};
//첫화면 16 * 16 그리드 생성 함수


container.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains("square")) {
        e.target.style.backgroundColor = "black";
    }
});
// 마우스 호버링 색칠 이벤트리스너




const btn = document.querySelector("button");

btn.addEventListener('click', () => {
    container.innerHTML = '';
    //이전 그리드 삭제

    // const squares = document.querySelectorAll(".square");
    // squares.forEach((square) => {
    // container.removeChild(square);
    // });
    //같은 코드인데 nodelist 흝어야돼서 최적화 느림


    let x;

    while (true) {
        x = Number(prompt("Choose the number of squares per side (1 to 100)"));

        if (x && !isNaN(x) && x <= 100 && x >= 1) {
            break;
        }

        alert("Please Type Valid Value.");
    };
    //입력값 유효한 수로 제한하기

    for (i = 0; i < x ** 2; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${100 / x}%`
        square.style.height = `${100 / x}%`
        container.appendChild(square);
    }
    //새 그리드 생성
});