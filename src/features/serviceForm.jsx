import { useState } from "react";

function updateService(id, changes) {
  setService(service.map((s) => (s.id === id ? { ...s, changes } : s)));
}

const [isEditing, setIsEditing] = useState(false);

isEditing ? <input value={draftName} /> : <button>Edit</button>