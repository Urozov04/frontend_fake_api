import axios from "axios";
import React, { useEffect, useState, type FormEvent } from "react";

const BASE_URL = "https://689c775658a27b18087e4ab4.mockapi.io";

const Home = () => {
  const [data, setData] = useState<any>(null);
  const [name, setName] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [reload, setReload] = useState(true);
  const [editingItem, setEditingItem] = useState<any>(null)

  useEffect(() => {
    axios.get(`${BASE_URL}/Student`).then((res) => setData(res.data));
  }, [reload]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newStudent = { name, birthdate, address, email };
    if(editingItem) {
      axios
        .put(`${BASE_URL}/Student/${editingItem.id}`, newStudent)
        .then(() => {
          setReload((p) => !p);
          setEditingItem(null)
          setName("");
          setBirthdate("");
          setAddress("");
          setEmail("");
        });
    }
    else {
      axios.post(`${BASE_URL}/Student`, newStudent).then(() => {
        setReload((p) => !p);
        setName("")
        setBirthdate("")
        setAddress("")
        setEmail("")
      });
    }
  };

  const handleUpdate = (item: any) => {
    setEditingItem(item)
    setName(item.name),
    setBirthdate(item.birthdate),
    setAddress(item.address),
    setEmail(item.email)
  }

  const handleDelete = (id: string) => {
    axios.delete(`${BASE_URL}/Student/${id}`).then(() => {
      setReload((p) => !p);
    });
  };

  return (
    <div className="container mx-auto">
      <form
        action=""
        onSubmit={handleSubmit}
        className="flex flex-col w-[50%] mx-auto gap-3"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded-[6px]"
          placeholder="Enter your fullname"
        />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="border rounded-[6px]"
          placeholder="Enter your address"
        />
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded-[6px]"
          placeholder="Enter your email"
        />
        <input
          type="date"
          value={birthdate}
          onChange={(e) => setBirthdate(e.target.value)}
          className="border rounded-[6px]"
          placeholder="Enter your birthdate"
        />
        <button className="border rounded-[6px]">
          {editingItem ? "save" : "submit"}
        </button>
      </form>
      <div className="mt-10 grid grid-cols-5 gap-4">
        {data?.map((item: any) => (
          <div key={item.id} className="p-4 bg-gray-200">
            <div>
              <img src={item.image} alt="" />
            </div>
            <h2>{item.name}</h2>
            <div className="flex flex-col gap-3">
              <button className="border bg-red-700" onClick={() => handleDelete(item.id)}>delete</button>
              <button className="border bg-green-600" onClick={() => handleUpdate(item)}>update</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(Home);
