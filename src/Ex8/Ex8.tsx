import React, { useReducer } from 'react';

const initialState = {
  name: '',
  email: ''
};

const formReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value };
    default:
      return state;
  }
};

const UserForm = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch({ type: 'UPDATE_FIELD', field: name, value });
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '300px'}}>
      <h2>User Information Form</h2>
      <div>
        <label>Tên:</label>
        <input
          type="text"
          name="name"
          value={state.name}
          onChange={handleChange}
          style={{ width: '100%', margin: '10px 0', padding:"5px 0" }}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={state.email}
          onChange={handleChange}
          style={{ width: '100%', margin: '10px 0', padding:"5px 0" }}
        />
      </div>
      <div style={{ marginTop: '20px', color: '#007bff', borderLeft: "3px solid #2b87e4ff", borderRadius: "4px", padding:"7px" }}>
        <h3 style={{color:"black"}}>Thông tin người dùng:</h3>
        <p> Tên: 
          <span style={{color:"black"}}>{state.name}</span>
        </p>
        <p>Email:
          <span style={{color:"black"}}>{state.email}</span>
        </p>
      </div>
    </div>
  );
};

export default UserForm;