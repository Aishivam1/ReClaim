function FoundItemCard({ item }) {
  return (
    <div>
      <h2>{item.title}</h2>

      <p>
        Category: {item.category}
      </p>

      <p>
        Color: {item.color}
      </p>

      <p>
        Location: {item.foundArea}
      </p>

      <p>
        Status: {item.status}
      </p>

      <p>
        Found By: {item.foundBy}
      </p>

      <hr />
    </div>
  );
}

export default FoundItemCard;