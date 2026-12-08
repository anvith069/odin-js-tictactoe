const gameboard = (function(){
    let board = ["","","",
                "","","",
                "","",""];
    function getelem(i){
        return board[i];
    }
    function changeelem(i,val){
        if(board[i]===""){
            board[i]=val;
            return true;
        }
        return false;
    }
    function returnBoard(){
        const tempb = board.slice(0);
        return tempb;
    }
    function resetBoard(){
        board.fill("");
    }
    return{
        getelem,
        changeelem,
        returnBoard,
        resetBoard,
    };
})();

function createPlayer(name,value){
    const pname = name;
    const pvalue = value;
    function getname(){
        return pname;
    }
    function getvalue(){
        return pvalue;
    }
    return{
        getname,
        getvalue,
    };
}

const gameController=(function(){
    const player1=createPlayer('Player 1','X');
    const player2=createPlayer('Player 2','O');
    const statusstrings = ['Tie!','Player 1 Wins','Player 2 Wins'];
    const winconditions = [[0,1,2],[3,4,5],[6,7,8],
                            [0,3,6],[1,4,7],[2,5,8],
                            [0,4,8],[2,4,6]];
    let playerturn = player1;
    let movecount = 0;
    let isGameDone = false;
    let boxtext = '';
    function getStatus(){
        return {
            turn : playerturn.getname(),
            board : gameboard.returnBoard(),
            gameover : isGameDone,
            boxtext : boxtext,
        }
    }
    function swapPlayer(){
        if(playerturn === player1){
            playerturn = player2;
        }
        else {
            playerturn = player1;
        }
    }
    function chooseBox(index){
        if(!isGameDone && index>=0 && index<=8 && gameboard.getelem(index)===""
            && Number.isInteger(index)){
            gameboard.changeelem(index,playerturn.getvalue());
            movecount++;
            return true;
        }
        else{
            return false;
        }
    }

    function checkWin(){
        const tb = gameboard.returnBoard();
        for(let val of winconditions){
            const i1 = val[0],i2=val[1],i3=val[2];
            if(tb[i1]!==""&&tb[i1]===tb[i2]&&tb[i1]===tb[i3]){
                if (tb[i1]==="X") return 1;
                else if(tb[i1]==="O") return 2;
            }
        }
        if (movecount===9) return 0;
        else return -1;
    }

    function playRound(index){
        const bln = chooseBox(index);
        if(bln === false) {
            boxtext = 'Invalid Move!';
        }
        else{
            const res = checkWin();
            if(res === 1|| res===2||res===0){
                isGameDone = true;
                boxtext = statusstrings[res];
            }
            else{
                swapPlayer();
                boxtext = '';
            }
        }
    }
    function resetGame(){
        gameboard.resetBoard();
        movecount=0;
        playerturn=player1;
        isGameDone = false;
        boxtext = '';
    }
    return {
        playRound,
        resetGame,
        getStatus,
    };
})();

const arrayblocks = [...document.querySelectorAll('.arrayelem')];
const gameboardcls = document.querySelector('.gameboard');
const displaystatusblock = document.querySelector('#textdisplay');
const resetbtnn = document.querySelector('#resetbtn');

const gameRenderer = (()=>{
    function renderArray(){
        const tempbb = gameboard.returnBoard();
        for(let i=0;i<9;i++){
            arrayblocks[i].textContent = tempbb[i];
        }
    }
    function resetBtn(){
        gameController.resetGame();
        renderUI();
    }
    function renderStatus(){
        const sts = gameController.getStatus();
        displaystatusblock.textContent = sts.boxtext;
    }
    function renderUI(){
        renderArray();
        renderStatus();
    }
    return{
        renderArray,
        resetBtn,
        renderStatus,
        renderUI,
    };
})();

gameboardcls.addEventListener('click',(e)=>{
    const tgt = e.target.closest('.arrayelem');
    if(!tgt || !gameboardcls.contains(tgt)) return;
    const index = Number(tgt.dataset.id);
    gameController.playRound(index);
    gameRenderer.renderUI();
});

resetbtnn.addEventListener('click',(e)=>{
    gameRenderer.resetBtn();
});