import React from "react";
import Card from "./components/card";

const App = () => {
  return (
    <div className="parent">
      <Card
        name="Saanvi Kumbhare"
        age={19}
        img="https://images.unsplash.com/photo-1783497825305-38546053047c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1NXx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        name="Bansi Karena"
        age={19}
        img="https://images.unsplash.com/photo-1782057808831-da75da987a42?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8"
      />
      <Card
        name="Nisha Sheikh"
        age={20}
        img="https://images.unsplash.com/photo-1782576417426-4ae01da20440?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3OXx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        name="Sakshi Patel"
        age={20}
        img="https://images.unsplash.com/photo-1782741575084-7b8f4cb5934f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4OHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        name="Sanjana Goswami"
        age={22}
        img="https://images.unsplash.com/photo-1783313207203-3d039ba6d2a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5NXx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        name="Krupa Shah"
        age={18}
        img="https://plus.unsplash.com/premium_photo-1783194129272-1836a8b6f3e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNjd8fHxlbnwwfHx8fHw%3D"
      />
    </div>
  );
};

export default App;
