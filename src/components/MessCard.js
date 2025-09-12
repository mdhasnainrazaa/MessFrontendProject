import './MessCard.css';
function MessCard({ mess }) {
  return (
    <div className="mess-card">
      <div className="mess-card-content">
        <h3 className="mess-card-title">{mess.name}</h3>
        <p className="mess-card-location">{mess.location}</p>
        <p className="mess-card-price">₹{mess.price}</p>
      </div>
    </div>
  );
}
export default MessCard;
