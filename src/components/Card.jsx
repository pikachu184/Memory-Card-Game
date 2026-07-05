function Card({ pokemon, handleClick}){
   return(
    <div 
       className = "card"
       onClick = {() => handleClick(pokemon.id)}
       >

        <img src = {pokemon.image} alt = {pokemon.name} />
        <h3> {pokemon.name} </h3>
       </div>
   );
}

export default Card;