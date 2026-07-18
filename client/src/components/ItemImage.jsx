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

// Same "Claim Ticket" theme — see FoundItemDetails.jsx / FoundItems.jsx / FoundItemCard.jsx
// ink #1B2430 · panel #EFE9DA · brass #B8863B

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

  const Icon = iconMap[category] || Package;

  return (
    <div className="w-full h-48 flex flex-col items-center justify-center gap-2 bg-[#EFE9DA]">
      <Icon size={56} strokeWidth={1.5} className="text-[#1B2430]/30" />
      <span className="font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.15em] text-[#1B2430]/35">
        No Photo
      </span>
    </div>
  );
}

export default ItemImage;