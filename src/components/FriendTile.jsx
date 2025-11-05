import React from "react";
import { Button } from "./Button";

const FriendTile = ({ friend, selectedFriend, onSelect }) => {
  return (
    <li key={friend.id} className={selectedFriend === friend ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      <p
        className={
          friend.balance < 0 ? "red" : friend.balance > 0 ? "green" : ""
        }
      >
        {friend.balance < 0
          ? `You owe ${friend.name} $${Math.abs(friend.balance)}`
          : friend.balance > 0
          ? `${friend.name} owes you $${friend.balance}`
          : `You and ${friend.name} are even`}
      </p>
      <Button action={() => onSelect(friend)}>
        {selectedFriend === friend ? "close" : "select"}
      </Button>
    </li>
  );
};

export default FriendTile;
