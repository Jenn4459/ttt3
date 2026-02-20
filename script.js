var squares = document.getElementsByClassName("square");
let turn = start();

for (i = 0; i < 9; i++) {
    squares[i].onclick = takeTurn;
}

const init_turn = document.getElementById("turn");
init_turn.innerText = "Current turn: " + turn;

const start_game = document.getElementById("button");
start_game.onclick = clear_board;

function start() {
    var start = Math.random();
    var first;
    if (start < 0.5) {
        first = 'X';
    } else {
        first = 'O';
    }
    return first;
}

function takeTurn() {
    let id = this.id;
    const XO = document.getElementById(id);
    if (turn == 'X') {
        if (XO.innerText == "") {
            turn = 'O';
            XO.innerText = "X";
        }
    } else if (turn == 'O') {
        if (XO.innerText == "") {
            turn = 'X';
            XO.innerText = "O";
        }
    }
    let your_sq = id.at(-1);
    alert("You chose square " + your_sq);

    const curr_turn = document.getElementById("turn");
    curr_turn.innerText = "Current turn: " + turn;
}

function clear_board() {
    for (i = 0; i < 9; i++) {
        let clear = document.getElementById("sq" + i);
        clear.innerText = "";
    }
    turn = start();
    const curr_turn = document.getElementById("turn");
    curr_turn.innerText = "Current turn: " + turn;
}