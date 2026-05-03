import { useEffect, useState } from "react";

const defaultFormData = {
  name: "",
  category: "",
  price: "",
  description: "",
  imageUrl: "",
  availabilitystatus: false,
};

function ItemForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues
      ? {
          ...defaultFormData,
          ...initialValues,
          price: initialValues.price ?? "",
          availabilitystatus: Boolean(initialValues.availabilitystatus),
        }
      : defaultFormData
  );

  useEffect(() => {
    if (initialValues) {
      setFormData({
        ...defaultFormData,
        ...initialValues,
        price: initialValues.price ?? "",
        availabilitystatus: Boolean(initialValues.availabilitystatus),
      });
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Availability Status</label>
      <input
        type="checkbox"
        name="availabilitystatus"
        checked={formData.availabilitystatus}
        onChange={handleChange}
      />

      <label>Image URL</label>
      <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;