function StatusBadge({ status }) {
  let badgeStyle =
    "px-3 py-1 rounded-full text-sm font-semibold";

  switch (status) {
    case "FOUND":
      badgeStyle += " bg-green-100 text-green-700";
      break;

    case "VERIFICATION_PENDING":
      badgeStyle += " bg-yellow-100 text-yellow-700";
      break;

    case "CLAIMED":
      badgeStyle += " bg-blue-100 text-blue-700";
      break;

    case "RETURNED":
      badgeStyle += " bg-gray-200 text-gray-700";
      break;

    default:
      badgeStyle += " bg-red-100 text-red-700";
  }

  return (
    <span className={badgeStyle}>
      {status}
    </span>
  );
}

export default StatusBadge;