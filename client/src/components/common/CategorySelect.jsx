import { useEffect, useState } from "react";
import { getPublicCategories } from "../../api/categoryApi";

function CategorySelect({
  value,
  onChange,
  placeholder = "Select category",
  required = false,
  className = "",
  includeAll = false,
  includeOther = false,
  id,
  name,
}) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const response = await getPublicCategories();
    if (response.success) {
      setCategories(response.data);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <select className={className} disabled>
        <option>Loading categories…</option>
      </select>
    );
  }

  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className={className}
    >
      <option value="">{placeholder}</option>
      {includeAll && <option value="">All Categories</option>}
      {categories.map((cat) => (
        <option key={cat._id} value={cat.name}>
          {cat.icon && <span>{cat.icon} </span>}
          {cat.name}
        </option>
      ))}
      {includeOther && <option value="Other">Other (custom)</option>}
    </select>
  );
}

export default CategorySelect;