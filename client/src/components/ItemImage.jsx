import {
  Briefcase,
  Wallet,
  Smartphone,
  Laptop,
  Key,
  Watch,
  FileText,
  CreditCard,
  Badge,
  Headphones,
  BatteryCharging,
  Package,
  Gem,
  Book,
} from "lucide-react";


const iconMap = {
  Bag: Briefcase,
  Wallet: Wallet,
  Phone: Smartphone,
  Laptop: Laptop,
  Keys: Key,
  Watch: Watch,
  "ID Card": CreditCard,
  Electronics: Headphones,
};


function ItemImage({ image, category }) {

  if (image) {
    return (
      <img
        src={image}
        alt={category}
        className="w-full h-48 object-cover"
      />
    );
  }


  const Icon =
    iconMap[category] || Package;


  return (
    <div className="w-full h-48 flex items-center justify-center bg-gray-100">

      <Icon
        size={80}
        className="text-gray-400"
      />

    </div>
  );
}


export default ItemImage;