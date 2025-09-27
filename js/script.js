console.log( `we're so back` );

const theGameBoard = ( function ()
{
    const board =
        [ ``, ``, ``,
            ``, ``, ``,
            ``, ``, `` ];

    return { board };
} )()

// const playGameConsole = ( board ) =>
// {
//     let turn = 1;
//     let player_1_symbol = prompt( `Player1: Choose "X" or "O"....` );
//     let player_2_symbol = prompt( `Player2: Choose "X" or "O"....` );
//     const scoreboard = ( () =>
//     {
//         const scoreboardObj = {};
//         scoreboardObj[ player_1_symbol ] = 0;
//         scoreboardObj[ player_2_symbol ] = 0;
//         return { scoreboardObj }
//     } )()

//     const userMakesChoice = ( symbol ) =>
//     {
//         let userChoiceLocation = prompt( `${ symbol } write an index number from 1 - 9` );

//         board.forEach( ( value, index ) =>
//         {
//             if ( index + 1 === +userChoiceLocation ) //matches existing index
//             {
//                 if ( value === `` )
//                 {
//                     board[ index ] = symbol;
//                     //userclick goes here
//                 }
//             }
//         } );
//         console.log( displayConsole() );
//         return board;
//     }

//     const checkForWin = ( symbol ) =>
//     {
//         let win = false;

//         const checkHorizontally = () =>
//         {
//             if ( board[ 0 ] === symbol && board[ 1 ] === symbol && board[ 2 ] === symbol ||
//                 board[ 3 ] === symbol && board[ 4 ] === symbol && board[ 5 ] === symbol ||
//                 board[ 6 ] === symbol && board[ 7 ] === symbol && board[ 8 ] === symbol )
//             {
//                 console.log( `horizontal win` );
//                 win = true;
//             }
//         }

//         const checkVertically = () =>
//         {
//             if ( board[ 0 ] === symbol && board[ 3 ] === symbol && board[ 6 ] === symbol ||
//                 board[ 1 ] === symbol && board[ 4 ] === symbol && board[ 7 ] === symbol ||
//                 board[ 2 ] === symbol && board[ 5 ] === symbol && board[ 8 ] === symbol )
//             {
//                 console.log( `vertical win` );
//                 win = true;
//             }
//         }

//         const checkDiagonally = () =>
//         {
//             if ( board[ 0 ] === symbol && board[ 4 ] === symbol && board[ 8 ] === symbol ||
//                 board[ 2 ] === symbol && board[ 4 ] === symbol && board[ 6 ] === symbol )
//             {
//                 console.log( `diagonal win` );
//                 win = true;
//             }
//         }

//         const checkForStalemate = () =>
//         {
//             let fullBoard = board.every( ( value ) =>
//             {
//                 return value !== ``;
//             } );

//             if ( fullBoard )
//             {
//                 console.log( `stalemate` );
//                 return win;
//             }
//         }

//         checkForStalemate();
//         checkVertically();
//         checkHorizontally();
//         checkDiagonally();

//         return win;
//     }

//     const addPointToScoreboard = ( player ) =>
//     {
//         scoreboard.scoreboardObj[ player ]++;
//         console.log( scoreboard.scoreboardObj );
//     }

//     const displayConsole = () =>
//     {
//         return `\n
//         ${ board[ 0 ] } | ${ board[ 1 ] } | ${ board[ 2 ] } \n
//         ${ board[ 3 ] } | ${ board[ 4 ] } | ${ board[ 5 ] } \n
//         ${ board[ 6 ] } | ${ board[ 7 ] } | ${ board[ 8 ] }`
//     };

//     const runGameRound = () =>
//     {
//         const playerTurn = ( player ) =>
//         {
//             let winner = false;
//             userMakesChoice( player );
//             if ( checkForWin( player ) )
//             {
//                 addPointToScoreboard( player );
//                 console.log( `player: "${ player }"  won` );
//                 winner = true;
//             }
//             else if ( checkForWin( player ) === false && turn > 7 )
//             {
//                 console.log( `stalemate` );
//             }
//             return winner;
//         }

//         while ( turn <= 9 ) 
//         {
//             if ( playerTurn( player_1_symbol ) )
//             {
//                 break;
//             }
//             else
//             {
//                 turn++;
//                 console.log( `turn: ${ turn }` );
//             }

//             if ( playerTurn( player_2_symbol ) )
//             {
//                 break;
//             }
//             else
//             {
//                 turn++;
//                 console.log( `turn: ${ turn }` );
//             }
//         }
//     }

//     return {runGameRound};
// }

const playWithGUI = ( board ) =>
{
    let idTarget = ``;
    let turn = 1;
    let player_1_symbol = prompt( `Player1: Choose "X" or "O"....` );
    let player_2_symbol = prompt( `Player2: Choose "X" or "O"....` );
    let roundStart = false;
    let round = 1;
    let stalemate = false;

    const scoreboard = ( () =>
    {
        const scoreboardObj = {};
        scoreboardObj[ player_1_symbol ] = 0;
        scoreboardObj[ player_2_symbol ] = 0;
        return { scoreboardObj }
    } )()

    const gameboardDisplay = () =>
    {
        const gameboard = document.querySelector( `#gameboard` );
        const gameboard_sections = document.querySelectorAll( `.section` );
        const gb_round = document.querySelector( `#round` );
        const gb_round_winner = document.querySelector( `#round_winner` );
        const gb_scoreboard_0 = document.querySelector( `#scoreboard_0` );
        const gb_scoreboard_1 = document.querySelector( `#scoreboard_1` );

    
        const displayRound = ( round ) =>
        {
            gb_round.textContent = `Round: ${ round }`

        }
        const displayRoundWinner = ( winner ) =>
        {
            gb_round_winner.textContent = `Round ${round} Winner: ${ winner }`;
        }
        const displayScoreboard = () =>
        {
            gb_scoreboard_0.textContent = ``;
            gb_scoreboard_1.textContent = ``;
            scoreBoardArr = Object.entries( scoreboard.scoreboardObj );
            gb_scoreboard_0.textContent = `${ scoreBoardArr[ 0 ][ 0 ] }: ${ scoreBoardArr[ 0 ][ 1 ] } `
            gb_scoreboard_1.textContent = `${ scoreBoardArr[ 1 ][ 0 ] }: ${ scoreBoardArr[ 1 ][ 1 ] } `
        }

        return { gameboard, gameboard_sections, displayRound, displayRoundWinner, displayScoreboard };
    }

    const userMakesChoice = ( symbol ) =>
    {
        let userChoiceLocation = idTarget;
        board.forEach( ( value, index ) =>
        {
            if ( index + 1 === +userChoiceLocation ) //matches existing index
            {
                if ( value === `` )
                {
                    board[ index ] = symbol;
                }
            }
        } );
        console.log( board );
        return board;
    }

    const checkForWin = ( symbol ) =>
    {
        let win = false;

        const checkHorizontally = () =>
        {
            if ( board[ 0 ] === symbol && board[ 1 ] === symbol && board[ 2 ] === symbol ||
                board[ 3 ] === symbol && board[ 4 ] === symbol && board[ 5 ] === symbol ||
                board[ 6 ] === symbol && board[ 7 ] === symbol && board[ 8 ] === symbol )
            {
                console.log( `horizontal win` );
                win = true;
            }
        }

        const checkVertically = () =>
        {
            if ( board[ 0 ] === symbol && board[ 3 ] === symbol && board[ 6 ] === symbol ||
                board[ 1 ] === symbol && board[ 4 ] === symbol && board[ 7 ] === symbol ||
                board[ 2 ] === symbol && board[ 5 ] === symbol && board[ 8 ] === symbol )
            {
                console.log( `vertical win` );
                win = true;
            }
        }

        const checkDiagonally = () =>
        {
            if ( board[ 0 ] === symbol && board[ 4 ] === symbol && board[ 8 ] === symbol ||
                board[ 2 ] === symbol && board[ 4 ] === symbol && board[ 6 ] === symbol )
            {
                console.log( `diagonal win` );
                win = true;
            }
        }

        const checkForStalemate = () =>
        {
            let fullBoard = board.every( ( value ) =>
            {
                return value !== ``;
            } );

            if ( fullBoard )
            {
                console.log( `stalemate` );
                return win;
            }
        }

        checkForStalemate();
        checkVertically();
        checkHorizontally();
        checkDiagonally();

        return win;
    }

    const addPointToScoreboard = ( player ) =>
    {
        scoreboard.scoreboardObj[ player ]++;
        console.log( scoreboard.scoreboardObj );
    }

    const gameLoop = () =>
    {

        gameboardDisplay().displayScoreboard();
        const cleanGameboard = () =>
        {
            const cleanGameboardDisplay = () =>
            {
                gameboardDisplay().gameboard_sections.forEach( ( section ) =>
                {
                    section.textContent = ``;
                } );
            }

            const cleanBoardArr = () =>
            {
                for ( const index in board )
                {
                    board[ index ] = ``;
                }
            }

            const cleanScoreBoardObj = () =>
            {
                for ( const key in scoreboard.scoreboardObj )
                {
                    scoreboard.scoreboardObj[ key ] = ``;
                }
            }

            const cleanAllOfGameboard = () =>
            {
                cleanGameboardDisplay();
                cleanBoardArr();
                cleanScoreBoardObj();
            }

            console.log( board );
            console.log( scoreboard.scoreboardObj );

            return { cleanGameboardDisplay, cleanBoardArr, cleanScoreBoardObj, cleanAllOfGameboard }

        }

        const playerTurn = ( player ) =>
        {
            let turnOver = false;
            userMakesChoice( player );
            if ( checkForWin( player ) && turn <= 9 )
            {
                addPointToScoreboard( player );
                console.log( `player: "${ player }"  won` );
                gameboardDisplay().displayRoundWinner( player );
                gameboardDisplay().displayScoreboard();
                turnOver = true;
            }
            else if ( checkForWin( player ) === false && turn >= 9 )
            {
                console.log( `stalemate` );
                gameboardDisplay().displayRoundWinner( `stalemate` );
                stalemate = true;
                turnOver = true;
            }
            return turnOver;
        }

        const gameRound = ( event ) =>
        {
            let gameRoundOver = false;
            idTarget = event.target.id;
            let player = ``;

            turn % 2 ? player = player_1_symbol : player = player_2_symbol;
            turn % 2 ?
                console.log( `player-turn: ${ player_1_symbol }` )
                : console.log( `player-turn: ${ player_2_symbol }` );

            //if turn is over, which IS true in stalemate
            if ( playerTurn( player ) && stalemate === false )
            {
                event.target.textContent = `${ player }`;
                console.log( `playerwon` );
                gameRoundOver = true;
                turn = 1;
                round++;
                cleanGameboard().cleanBoardArr();
            }
            else if ( playerTurn( player ) && stalemate === true )
            {
                event.target.textContent = `${ player }`;
                console.log( `ITS A STALEMATE, BOTH ARE LOSERS` );
                gameRoundOver = true;
                turn = 1;
                round++;
                cleanGameboard().cleanBoardArr();
            }
            else
            {
                event.target.textContent = `${ player }`;
                turn++;
                console.log( `turn: ${ turn }` );
                //display playerturn
            }

            gameboardDisplay().displayRound( round );


            return gameRoundOver;
        }

        //do not forget this is a loop
        gameboardDisplay().gameboard_sections.forEach( ( section ) =>
        {
            section.addEventListener( `click`, ( e ) =>
            {
                if ( roundStart )
                {
                    alert( `next round` );
                    cleanGameboard().cleanGameboardDisplay();
                    cleanGameboard().cleanBoardArr();
                    roundStart = false;
                }

                else if ( gameRound( e ) ) //gameRound cannot happen more than once
                {
                    if ( stalemate === true )
                    {
                        alert( `stalemate` );
                        stalemate = false
                    }
                    else { alert( `declare winner` ); }
                    roundStart = true;
                }

            } );
            ///kill event listener after win
        } );
    }

    return { gameLoop};
}

playWithGUI( theGameBoard.board ).gameLoop();
// playWithGUI( theGameBoard.board ).gameboardDisplay().displayScoreboard();