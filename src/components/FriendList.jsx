import React from "react";
import FriendTile from "./FriendTile";

const FriendList = ({ FriendList, selectedFriend, onSelect }) => {
  return (
    <div>
      <h1>Friend List</h1>
      <ul>
        {FriendList.map((friend) => (
          <FriendTile
            friend={friend}
            onSelect={onSelect}
            selectedFriend={selectedFriend}
          />
        ))}
      </ul>
    </div>
  );
};

export default FriendList;
