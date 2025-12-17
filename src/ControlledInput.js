import React, { useState, useEffect } from 'react';

function ControlledInput() {
  const [value, setValue] = useState('');
const [debouncedValue, setDebouncedValue] = useState('');
const[loading, setLoading] = useState(false);
  const handleChange = (event) => {
    const newValue = event.target.value;
    setValue(newValue);
  };


  const handleSubmit = () => {
    setLoading(true);
    const timer = setTimeout(() => {
        setDebouncedValue(value);
        setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  };
//   useEffect(() => {
//         const timer = setTimeout(() => {
//             setLoading(false);
//         }, 3000);
//         return () => clearTimeout(timer);
//     }, [value]);

  return (
    <div>
      <input value={value} onChange={handleChange} />
      <button onClick={handleSubmit}>Submit</button>
      <p>Current value: {value}</p>
        {loading && <p>Loading...</p>}
      <p>Debounced value: {debouncedValue}</p>
    </div>
  );
}

export default ControlledInput;
