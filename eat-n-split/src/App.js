// src/App.js
import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function Button({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={
        "px-5 py-2.5 rounded-7 font-bold cursor-pointer transition-all text-slate-800 bg-brand-medium hover:bg-brand-dark " +
        className
      }
    >
      {children}
    </button>
  );
}

export default function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function handleShowAddFriend() {
    setShowAddFriend((s) => !s);
  }

  function handleAddFriend(friend) {
    setFriends((f) => [...f, friend]);
    setShowAddFriend(false);
  }

  function handleSelection(friend) {
    setSelectedFriend((cur) => (cur?.id === friend.id ? null : friend));
    setShowAddFriend(false);
  }

  function handleSplitBill(value) {
    setFriends((f) =>
      f.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    setSelectedFriend(null);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="grid grid-cols-[34rem_44rem] gap-x-16 items-start min-h-[66vh] w-full max-w-[90rem]">
        <div className="space-y-4">
          <FriendsList
            friends={friends}
            selectedFriend={selectedFriend}
            onSelection={handleSelection}
          />

          {showAddFriend && (
            <FormAddFriend onAddFriend={handleAddFriend} />
          )}

          <div className="flex justify-end">
            <Button onClick={handleShowAddFriend}>
              {showAddFriend ? "Close" : "Add friend"}
            </Button>
          </div>
        </div>

        {selectedFriend && (
          <FormSplitBill
            selectedFriend={selectedFriend}
            onSplitBill={handleSplitBill}
            key={selectedFriend.id}
          />
        )}
      </div>
    </div>
  );
}

function FriendsList({ friends, onSelection, selectedFriend }) {
  return (
    <ul className="space-y-2 text-[1.4rem]">
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          selectedFriend={selectedFriend}
          onSelection={onSelection}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelection, selectedFriend }) {
  const isSelected = selectedFriend?.id === friend.id;

  return (
    <li
      className={`flex items-center justify-between p-3 rounded-7 transition-colors ${
        isSelected ? "bg-brand-lightest" : "hover:bg-brand-lightest"
      }`}
    >
      <div className="flex items-center gap-4">
        <img
          src={friend.image}
          alt={friend.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="text-[1.6rem]">{friend.name}</h3>

          {friend.balance < 0 && (
            <p className="text-red-600">
              You owe {friend.name} {Math.abs(friend.balance)}€
            </p>
          )}
          {friend.balance > 0 && (
            <p className="text-green-700">
              {friend.name} owes you {Math.abs(friend.balance)}€
            </p>
          )}
          {friend.balance === 0 && <p>You and {friend.name} are even</p>}
        </div>
      </div>

      <Button onClick={() => onSelection(friend)} className="self-stretch">
        {isSelected ? "Close" : "Select"}
      </Button>
    </li>
  );
}

function FormAddFriend({ onAddFriend }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !image) return;

    const id = crypto.randomUUID();
    const newFriend = {
      id,
      name,
      image: `${image}?=${id}`,
      balance: 0,
    };

    onAddFriend(newFriend);

    setName("");
    setImage("https://i.pravatar.cc/48");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-[1fr_1.5fr] items-center gap-4 bg-brand-lightest p-3 rounded-7 text-[1.6rem] mb-4"
    >
      <label className="font-medium first-letter:inline-block first-letter:mr-1 first-letter:text-[1.8rem]">
        👫 Friend name
      </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="text-[1.5rem] p-2 text-center border rounded border-brand-light focus:border-brand-dark outline-none"
      />

      <label className="font-medium first-letter:inline-block first-letter:mr-1 first-letter:text-[1.8rem]">
        🌄 Image URL
      </label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="text-[1.5rem] p-2 text-center border rounded border-brand-light focus:border-brand-dark outline-none"
      />

      <div></div>
      <Button>Add</Button>
    </form>
  );
}

function FormSplitBill({ selectedFriend, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const paidByFriend = bill ? bill - paidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !paidByUser) return;
    onSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByUser);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-[1fr_12rem] gap-4 items-center bg-brand-lightest rounded-7 p-[3.2rem] px-[4rem] text-[1.6rem]"
    >
      <h2 className="col-span-2 text-[2.2rem] uppercase tracking-tight mb-4">
        Split a bill with {selectedFriend.name}
      </h2>

      <label className="font-medium first-letter:inline-block first-letter:mr-1 first-letter:text-[1.8rem]">
        💰 Bill value
      </label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
        className="text-[1.5rem] p-2 text-center border rounded border-brand-light focus:border-brand-dark outline-none"
      />

      <label className="font-medium first-letter:inline-block first-letter:mr-1 first-letter:text-[1.8rem]">
        🧍‍♀️ Your expense
      </label>
      <input
        type="text"
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(
            Number(e.target.value) > bill ? paidByUser : Number(e.target.value)
          )
        }
        className="text-[1.5rem] p-2 text-center border rounded border-brand-light focus:border-brand-dark outline-none"
      />

      <label className="font-medium first-letter:inline-block first-letter:mr-1 first-letter:text-[1.8rem]">
        👫 {selectedFriend.name}'s expense
      </label>
      <input
        type="text"
        disabled
        value={paidByFriend}
        className="text-[1.5rem] p-2 text-center border rounded border-brand-light bg-transparent"
      />

      <label className="font-medium first-letter:inline-block first-letter:mr-1 first-letter:text-[1.8rem]">
        🤑 Who is paying the bill
      </label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
        className="text-[1.5rem] p-2 text-center border rounded border-brand-light focus:border-brand-dark outline-none"
      >
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>

      <div></div>
      <Button>Split bill</Button>
    </form>
  );
}
