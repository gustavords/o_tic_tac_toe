console.log( `we're so back` );

function Gameboard ()
{
    this.board =
        [ ``, ``, ``,
            ``, ``, ``,
            ``, ``, `` ]
}

const currGameboard = new Gameboard();

const playGame = ( board ) =>
{
    let round = 1;
    let player_1_symbol = prompt( `Player1: Choose "X" or "O"....` );
    let player_2_symbol = prompt( `Player2: Choose "X" or "O"....` );


    const userMakesChoice = ( symbol ) =>
    {
        let userChoiceLocation = prompt( `write an index number from 1 - 9` );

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

        console.log(
            `${ board[ 0 ] } | ${ board[ 1 ] } | ${ board[ 2 ] }
         ${ board[ 3 ] } | ${ board[ 4 ] } | ${ board[ 5 ] }
         ${ board[ 6 ] } | ${ board[ 7 ] } | ${ board[ 8 ] }` );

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

        checkVertically();
        checkHorizontally();
        checkDiagonally();

        return win;
    }

    const rounds = () =>
    {
        while ( round <= 9 ) //change to 9
        {
            userMakesChoice( player_1_symbol );

            if ( checkForWin( player_1_symbol ) )
            {
                console.log( `player 1 won` )
                return;
            }

            userMakesChoice( player_2_symbol );

            if ( checkForWin( player_2_symbol ) )
            {
                console.log( `player 2 won` )
                return;
            }

            round++;
        }
    }

    return { userMakesChoice, rounds };
}



playGame( currGameboard.board ).rounds();
// playGame( currGameboard.board ).userMakesChoice();
