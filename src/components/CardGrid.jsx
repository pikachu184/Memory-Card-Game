import Card from './Card';
 
function CardGrid({ cards, handleClick }) {
    return (
        <div className="card-grid">
            {cards.map((card) => (
                <Card key={card.id} pokemon={card} handleClick={handleClick}
                />
            ))}
        </div>
    );
}
export default CardGrid;