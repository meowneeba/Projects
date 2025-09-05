import { useState } from "react";

const categories = [
  "Bathroom",
  "Bedroom",
  "Gaming Room",
  "Kitchen",
  "Study Room",
  "TV Lounge"
];
const themes = [
  "Modern",
  "Furnished",
  "Minimal",

];
const colorSchemes = [
  "Warm Neutrals",
  "Coastal Blue", 
  "Blush & Rose",
  "Rich Terracotta",
  "Black & White"
];

export default function AddTemplate() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    size: "small",
    category: categories[0],
    theme: themes[0],
    colorScheme: colorSchemes[0]
  });
  const [image, setImage] = useState(null);
  const [glb, setGlb] = useState(null);

  const save = () => {
    if (!form.title || !form.description || !image || !glb) {
      alert("All fields except dimensions are required");
      return;
    }
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append("width", 0);
    fd.append("height", 0);
    fd.append("depth", 0);
    fd.append("image", image);
    fd.append("glb", glb);

    fetch("http://localhost:5000/api/admin/templates", {
      method: "POST",
      headers: { Authorization: "Bearer " + localStorage.getItem("token") },
      body: fd
    }).then(() => (window.location = "/admin"));
  };

  return (
    <main className="container">
      <h1 className="main-title">Add New Template</h1>
      <p className="main-subtitle">Create a new template for your 3D decor collection</p>

      <div className="form-container">
        <div className="form-group">
          <label>Template Title</label>
          <input
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="Enter template title"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            placeholder="Enter template description"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Size</label>
            <select
              value={form.size}
              onChange={e => setForm({ ...form, size: e.target.value })}
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              {categories.map(c => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Theme</label>
          <select
            value={form.theme}
            onChange={e => setForm({ ...form, theme: e.target.value })}
          >
            {themes.map(t => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Color Scheme</label>
          <select
            value={form.colorScheme}
            onChange={e => setForm({ ...form, colorScheme: e.target.value })}
          >
            {colorSchemes.map(cs => (
              <option key={cs} value={cs}>
                {cs}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Template Image</label>
            <input 
              type="file" 
              onChange={e => setImage(e.target.files[0])}
              accept="image/*"
            />
          </div>

          <div className="form-group">
            <label>3D Model (.glb)</label>
            <input 
              type="file" 
              onChange={e => setGlb(e.target.files[0])}
              accept=".glb"
            />
          </div>
        </div>

        <button className="continue-btn" onClick={save}>
          Save Template
        </button>
      </div>
    </main>
  );
}

