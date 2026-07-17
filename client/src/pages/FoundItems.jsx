import { useEffect, useState } from "react";

import { getFoundItems } from "../api/foundItemApi";

import FoundItemCard from "../components/FoundItemCard";

function FoundItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const response = await getFoundItems();

    setItems(response.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Found Items</h1>

      <div
        style={{
          backgroundColor: "#5b89cd",
          border: "2px solid #030f20",
          borderRadius: "10px",
          padding: "20px",
          width: "300px",
          margin: "15px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        {items.map((item) => (
          <FoundItemCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default FoundItems;
