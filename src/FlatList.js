import React, { useEffect, useState } from "react";

function FlatList() {
  const [data, setData] = useState([]);          // full data
  const [filteredData, setFilteredData] = useState([]); // filtered data
  const [searchText, setSearchText] = useState("");

  // Fetch API Data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then(res => res.json())
      .then(json => {
        setData(json);
        setFilteredData(json); // initially show all
      })
      .catch(err => console.log(err));
  }, []);

  // Handle Search
  const handleSearch = (text) => {
    setSearchText(text);

    if (text.trim() === "") {
      setFilteredData(data);       // show all again
      return;
    }

    const lower = text.toLowerCase();

    const results = data.filter(item =>
      item.title.toLowerCase().includes(lower) || 
      item.id.toString().includes(lower) ||
      item.userId.toString().includes(lower)
    );

    setFilteredData(results);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Todo List With Search</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by title, id, or userId..."
        value={searchText}
        onChange={(e) => handleSearch(e.target.value)}
        style={{
          width: "95%",
          padding: "10px",
          marginBottom: "20px",
          border: "1px solid #aaa",
          borderRadius: "8px",
          fontSize: "16px"
        }}
      />

      {/* Render Filtered List */}
      {filteredData.map((item) => (
        <div
          key={item.id}
          style={{
            width: "95%",
            border: "1px solid #007BFF",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "5px",
            background: "white"
          }}
        >
          <p><b>UserId:</b> {item.userId}</p>
          <p><b>ID:</b> {item.id}</p>
          <p><b>Title:</b> {item.title}</p>
          <p><b>Completed:</b> {item.completed ? "Yes" : "No"}</p>
        </div>
      ))}
    </div>
  );
}

export default FlatList;
