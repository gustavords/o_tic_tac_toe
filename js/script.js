console.log( `we're so back` );

const theGameBoard = ( function ()
{
    const board =
        [ ``, ``, ``,
            ``, ``, ``,
            ``, ``, `` ];

    return { board };
} )()

const playGameConsole = ( board ) =>
{
    let turn = 1;
    let player_1_symbol = prompt( `Player1: Choose "X" or "O"....` );
    let player_2_symbol = prompt( `Player2: Choose "X" or "O"....` );
    const scoreboard = ( () =>
    {
        const scoreboardObj = {};
        scoreboardObj[ player_1_symbol ] = 0;
        scoreboardObj[ player_2_symbol ] = 0;
        return { scoreboardObj }
    } )()

    const userMakesChoice = ( symbol ) =>
    {
        let userChoiceLocation = prompt( `${ symbol } write an index number from 1 - 9` );

        board.forEach( ( value, index ) =>
        {
            if ( index + 1 === +userChoiceLocation ) //matches existing index
            {
                if ( value === `` )
                {
                    board[ index ] = symbol;
                    //userclick goes here
                }
            }
        } );
        console.log( displayConsole() );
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

    const displayConsole = () =>
    {
        return `\n
        ${ board[ 0 ] } | ${ board[ 1 ] } | ${ board[ 2 ] } \n
        ${ board[ 3 ] } | ${ board[ 4 ] } | ${ board[ 5 ] } \n
        ${ board[ 6 ] } | ${ board[ 7 ] } | ${ board[ 8 ] }`
    };

    const runGameRound = () =>
    {
        const playerTurn = ( player ) =>
        {
            let winner = false;
            userMakesChoice( player );
            if ( checkForWin( player ) )
            {
                addPointToScoreboard( player );
                console.log( `player: "${ player }"  won` );
                winner = true;
            }
            else if ( checkForWin( player ) === false && turn > 7 )
            {
                console.log( `stalemate` );
            }
            return winner;
        }

        while ( turn <= 9 ) 
        {
            if ( playerTurn( player_1_symbol ) )
            {
                break;
            }
            else
            {
                turn++;
                console.log( `turn: ${ turn }` );
            }

            if ( playerTurn( player_2_symbol ) )
            {
                break;
            }
            else
            {
                turn++;
                console.log( `turn: ${ turn }` );
            }
        }
    }

    return { userMakesChoice, runGameRound, checkForWin };
}


const playWithGUI = ( board ) =>
{

    let idTarget = ``;
    let turn = 1;
    let player_1_symbol = prompt( `Player1: Choose "X" or "O"....` );
    let player_2_symbol = prompt( `Player2: Choose "X" or "O"....` );
    let roundStart = false;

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


        return { gameboard, gameboard_sections };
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

    const playerTurn = ( player ) =>
    {
        let winner = false;
        userMakesChoice( player );
        if ( checkForWin( player ) )
        {
            addPointToScoreboard( player );
            console.log( `player: "${ player }"  won` );
            winner = true;
        }
        else if ( checkForWin( player ) === false && turn > 7 )
        {
            console.log( `stalemate` );
        }
        return winner;
    }

    const displayUserClick = () =>
    {
        const cleanGameboard = () =>
        {
            gameboardDisplay().gameboard_sections.forEach( ( section ) =>
            {
                section.textContent = ``;
            } );

            // board.forEach( ( value, index ) =>
            // {
            //     board[ index ] = ``;
            //     value = ``;
            // } );

            for ( const index in board )
            {
                board[ index ] = ``;
            }

            for ( const key in scoreboard.scoreboardObj )
            {
                scoreboard.scoreboardObj[ key ] = ``;
            }


            // scoreboard.scoreboardObj[ 0 ] = 0;
            // scoreboard.scoreboardObj[ 1 ] = 0;

            console.log( board );
            console.log( scoreboard.scoreboardObj );

        }

        const gameRound = ( event ) =>
        {
            let gameRoundOver = false;
            idTarget = event.target.id;
            let player = ``;

            turn % 2 ? player = player_1_symbol : player = player_2_symbol;

            if ( playerTurn( player ) )
            {
                event.target.textContent = `${ player }`;
                console.log( `playerwon` );
                gameRoundOver = true;
            }
            else
            {
                event.target.textContent = `${ player }`;
                turn++;
                console.log( `turn: ${ turn }` );
            }

            return gameRoundOver;
        }



        gameboardDisplay().gameboard_sections.forEach( ( section ) =>
        {
            section.addEventListener( `click`, ( e ) =>
            {
                if ( roundStart )
                {
                    alert( `next round` );
                    cleanGameboard();
                    roundStart = false;
                }
                else if ( gameRound( e ) )
                {
                    alert( `declare winner` );
                    roundStart = true;
                }
            } );
            ///kill event listener after win
        } );



    }

    const runGame = () =>
    {
        displayUserClick();
    }

    return { runGame };
}

playWithGUI( theGameBoard.board ).runGame();




