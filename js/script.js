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

    const userMakesChoice = () =>
    {
        let userChoiceLocation = prompt( `write an index number from 1 - 9` );

        board.forEach( ( value, index ) =>
        {
            if ( index + 1 === +userChoiceLocation ) //matches existing index
            {
                if ( value === `` )
                {
                    board[ index ] = `x`
                }
            }
        } );

        return board;
    }

    const checkForWinner = () =>
    {
        const checkHorizontally = () =>
        {
            board.forEach( ( locationIndex ) =>
            {
                if ( typeof locationIndex !== `undefined` ) //array not empty at index (i>9 || i<0)
                {
                    for ( const key in locationIndex )
                    {
                        if ( locationIndex[ key ] === `x` )
                        {
                            console.log( `${ key }: ${ locationIndex[ key ] }` );

                        }

                    }
                }
            } );
        }
    }
    const rounds = () =>
    {
        while ( round <= 3 ) //change to 9
        {
            userMakesChoice();
            round++;
        }
    }

    return { userMakesChoice, rounds }
}

// playGame( currGameboard.board ).rounds();
playGame( currGameboard.board ).userMakesChoice();
