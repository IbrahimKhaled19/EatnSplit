import React from "react";
import { Button } from "./Button";
import { useState } from "react";

const FriendForm = ({ onAddFriend }) => {
  const [name, setName] = useState("");
  const [imageURL, setImageURL] = useState("https://i.pravatar.cc/48");

  function handleSubmit(e) {
    e.preventDefault();
    const id = crypto.randomUUID();
    const newFriend = {
      name,
      image: imageURL + `?u=${Date.now()}`,
      balance: 0,
      id: id,
    };
    onAddFriend(newFriend);
    setName("");
    setImageURL("https://i.pravatar.cc/48");
  }
  return (
    <div>
      <form className="form-add-friend" onSubmit={handleSubmit}>
        <label> 👬Friend name</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label>🌆Image URL</label>
        <input
          type="text"
          required
          value={imageURL}
          onChange={(e) => setImageURL(e.target.value)}
        />
        <Button>Add Friend</Button>
      </form>
    </div>
  );
};

export default FriendForm;
