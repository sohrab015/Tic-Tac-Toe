
import React, { useState } from 'react';
import './TicTacToe.css'
import circle_icon from '../Assets/t-circle.png'
import crexx_icon from '../Assets/t-cross.png'

let data = ["", "", "", "", "", "", "", "", ""]

const TicTacToe = () => {

    let [count, setCount] = useState(0);
    let [lock, setLock] = useState(false);
    let [result, setResult] = useState("");


    const toggle = (e, num) => {
        if (lock || data[num] !== "") {
            return;
        }

        if (count % 2 === 0) {
            e.target.innerHTML = `<img src='${crexx_icon}'>`;
            data[num] = "x";
            setCount(count + 1);
        }
        else {
            e.target.innerHTML = `<img src='${circle_icon}'>`;
            data[num] = "o";
            setCount(count + 1);
        }

        checkWin();
    }


    const checkWin = () => {
        if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
            won(data[0]);
        }
        else if (data[3] === data[4] && data[4] === data[5] && data[5] !== "") {
            won(data[3]);
        }
        else if (data[6] === data[7] && data[7] === data[8] && data[8] !== "") {
            won(data[6]);
        }
        else if (data[0] === data[3] && data[3] === data[6] && data[6] !== "") {
            won(data[0]);
        }
        else if (data[1] === data[4] && data[4] === data[7] && data[7] !== "") {
            won(data[1]);
        }
        else if (data[2] === data[5] && data[5] === data[8] && data[8] !== "") {
            won(data[2]);
        }
        else if (data[0] === data[4] && data[4] === data[8] && data[8] !== "") {
            won(data[0]);
        }
        else if (data[2] === data[4] && data[4] === data[6] && data[6] !== "") {
            won(data[2]);
        }
        else if (count === 8) {
            setLock(true);
            setResult("It's a Draw!");
        }
    }


    const won = (winner) => {
        setLock(true);

        if (winner === "x") {
            setResult("Cross Wins!");
        }
        else {
            setResult("Circle Wins!");
        }
    }


    const reset = () => {
        data = ["", "", "", "", "", "", "", "", ""];
        setCount(0);
        setLock(false);
        setResult("");

        let boxes = document.querySelectorAll('.boxes');

        boxes.forEach((box) => {
            box.innerHTML = "";
        });
    }


    return (
        <div className='container'>
            <h1 className="title">Tic Tac Toe Game In <span>React</span></h1>

            <h2 className="result">{result}</h2>

            <div className="bord">

                <div className="row1">
                    <div className="boxes" onClick={(e) => { toggle(e, 0) }}></div>
                    <div className="boxes" onClick={(e) => { toggle(e, 1) }}></div>
                    <div className="boxes" onClick={(e) => { toggle(e, 2) }}></div>
                </div>

                <div className="row2">
                    <div className="boxes" onClick={(e) => { toggle(e, 3) }}></div>
                    <div className="boxes" onClick={(e) => { toggle(e, 4) }}></div>
                    <div className="boxes" onClick={(e) => { toggle(e, 5) }}></div>
                </div>

                <div className="row3">
                    <div className="boxes" onClick={(e) => { toggle(e, 6) }}></div>
                    <div className="boxes" onClick={(e) => { toggle(e, 7) }}></div>
                    <div className="boxes" onClick={(e) => { toggle(e, 8) }}></div>
                </div>

            </div>

            <button className="reset" onClick={reset}>Reset</button>
        </div>
    );
};

export default TicTacToe;
