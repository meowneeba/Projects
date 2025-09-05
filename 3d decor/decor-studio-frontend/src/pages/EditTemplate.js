import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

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

export default function EditTemplate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tpl, setTpl] = useState(null);
  const [image, setImage] = useState(null);
  const [glb, setGlb] = useState(null);

  useEffect(() => {
    api("/admin/templates").then(r => r.json()).then(list => {
      setTpl(list.find(t => t._id === id));
    });
  }, [id]);

  if (!tpl) return null;

  const save = () => {
    const fd = new FormData();
    fd.append("title", tpl.title);
    fd.append("description", tpl.description);
    fd.append("size", tpl.size);
    fd.append("category", tpl.category);
    fd.append("theme", tpl.theme);
    fd.append("colorScheme", tpl.colorScheme);
    fd.append("width", 0);
    fd.append("height", 0);
    fd.append("depth", 0);
    if (image) fd.append("image", image);
    if (glb) fd.append("glb", glb);

    fetch(`http://localhost:5000/api/admin/templates/${id}`, {
      method: "PUT",
      headers: { Authorization: "Bearer " + localStorage.getItem("token") },
      body: fd
    }).then(() => navigate("/admin"));
  };

  return (
    <main className="container">
      <h1 className="main-title">Edit Template</h1>
      <p className="main-subtitle">Update the template details for your 3D decor collection</p>

      <div className="form-container">
        <div className="form-group">
          <label>Template Title</label>
          <input
            value={tpl.title}
            onChange={e => setTpl({ ...tpl, title: e.target.value })}
            placeholder="Enter template title"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            value={tpl.description}
            onChange={e => setTpl({ ...tpl, description: e.target.value })}
            placeholder="Enter template description"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Size</label>
            <select
              value={tpl.size}
              onChange={e => setTpl({ ...tpl, size: e.target.value })}
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={tpl.category}
              onChange={e => setTpl({ ...tpl, category: e.target.value })}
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
            value={tpl.theme}
            onChange={e => setTpl({ ...tpl, theme: e.target.value })}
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
            value={tpl.colorScheme}
            onChange={e => setTpl({ ...tpl, colorScheme: e.target.value })}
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
            <label>Replace Template Image</label>
            <input 
              type="file" 
              onChange={e => setImage(e.target.files[0])}
              accept="image/*"
            />
          </div>

          <div className="form-group">
            <label>Replace 3D Model (.glb)</label>
            <input 
              type="file" 
              onChange={e => setGlb(e.target.files[0])}
              accept=".glb"
            />
          </div>
        </div>

        <button className="continue-btn" onClick={save}>
          Update Template
        </button>
      </div>
    </main>
  );
}

