function createHarryPotterCard({ name, house, image }) {

    const houseClass = house ? house.toLowerCase() : "no-house";
    
    return (
        <article className="hp-card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
            <p>{house}</p>
        </article>
    );
}

export default HarryPotterCard;
