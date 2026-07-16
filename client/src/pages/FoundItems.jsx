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
    <div>

      <h1>
        Found Items
      </h1>


      {
        items.map((item) => (

          <FoundItemCard 
            key={item._id}
            item={item}
          />

        ))
      }


    </div>
  );
}


export default FoundItems;