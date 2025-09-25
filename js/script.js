console.log( `we're so back` );

function Gameboard ()
{
    this.board =
        [ { 1: `` }, { 2: `` }, { 3: `` },
        { 4: `` }, { 5: `` }, { 6: `` },
        { 7: `` }, { 8: `` }, { 9: `` } ];
}

const currGameboard = new Gameboard();

const playGame = ( board ) =>
{

    const userMakesChoice = () =>
    {
        let userChoiceLocation = prompt( `write an index number from 1 - 9` );
        board.forEach( ( locationIndex ) =>
        {
            if ( typeof locationIndex !== `undefined` ) //array not empty at index (i>9 || i<0)
            {
                for ( const key in locationIndex )
                {
                    if ( userChoiceLocation === key ) 
                    {
                        console.log( `here` );
                        if ( locationIndex[ key ] === `` )
                        {
                            locationIndex[ key ] = `x`
                        }
                    }
                    console.log( `${ key }: ${ locationIndex[ key ] }` )
                }
            }
        } );
        return board;
    }

    

    return { userMakesChoice }
}

playGame( currGameboard.board ).userMakesChoice();