import { useState } from "react";
import "./App.css";

import SushiDefault from "./images/adisyonSushiDefault.webp";
import SushiCucumber from "./images/adisyonSushiCucumber.webp";
import SushiCucumberDefault from "./images/adisyonSushiCucumberDefault.webp";

const initialTableNumbers = Array.from({ length: 14 }, (_, i) => i + 1);

const initialFoodItems = [
  {
    img: SushiDefault,
    name: "Classic Sushi",
    price: 12,
  },
  {
    img: SushiCucumber,
    name: "Cucumber Sushi",
    price: 15,
  },
  {
    img: SushiCucumberDefault,
    name: "Mixed Sushi",
    price: 16,
  },
];

//₺

function App() {
  const [activeView, setActiveView] = useState({ type: "tables", table: null });

  function handleShowTable(num) {
    setActiveView({ type: "foods", table: num });
  }

  function handleBack() {
    setActiveView({ type: "tables", table: null });
  }

  function handleEditFood() {
    setActiveView({ type: "editFoods", table: null });
  }

  function handleEditPlaces() {
    setActiveView({ type: "editPlaces", table: null });
  }

  return (
    <div className="app">
      <Navbar></Navbar>
      <MainContent>
        <SideBar
          onBack={handleBack}
          onEditFood={handleEditFood}
          onEditPlaces={handleEditPlaces}
        ></SideBar>
        {activeView.type === "foods" && (
          <Foods table={activeView.table}></Foods>
        )}
        {activeView.type === "editFoods" && <EditFoods></EditFoods>}
        {activeView.type === "editPlaces" && <EditPlaces></EditPlaces>}
        {activeView.type === "tables" && (
          <Tables onActiveTable={handleShowTable}></Tables>
        )}

        <Check table={activeView.table}></Check>
      </MainContent>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <span>OverCooked Adisyon</span>
      <div>Bahçe</div>
      <div>Salon 1</div>
      <div>Salon 2</div>
      <div>Teras</div>
    </nav>
  );
}

function MainContent({ children }) {
  return <div className="main-container">{children}</div>;
}

function SideBar({ onBack, onEditFood, onEditPlaces }) {
  return (
    <div className="sidebar">
      <button onClick={onBack}>
        <span>↶</span>
        Ana Sayfa
      </button>
      <button onClick={onEditFood}>
        <span>🥨</span>
        Yemekleri düzenle
      </button>
      <button onClick={onEditPlaces}>
        <span>🪑</span>
        Mekanları Düzenle
      </button>
    </div>
  );
}

function Tables({ onActiveTable }) {
  return (
    <div className="tables">
      {initialTableNumbers.map((num) => (
        <Table num={num} key={num} onActiveTable={onActiveTable}></Table>
      ))}
    </div>
  );
}

function Table({ num, onActiveTable }) {
  return (
    <div className="table">
      <button className="table-btn" onClick={() => onActiveTable(num)}>
        Masa {num}
      </button>
    </div>
  );
}

function Foods({ table }) {
  return (
    <div className="foods">
      {initialFoodItems.map((foodItem) => (
        <FoodItem foodItem={foodItem}></FoodItem>
      ))}
    </div>
  );
}

function FoodItem({ foodItem }) {
  return (
    <div className="food-item">
      <img src={foodItem.img} alt={foodItem.name} />
      <p>{foodItem.name}</p>
      <p>{foodItem.price}$</p>
      <div className="food-btn-container">
        <button className="food-btn food-remove-btn">-</button>
        <button className="food-btn food-add-btn">+</button>
      </div>
    </div>
  );
}

function EditFoods() {
  return <div>edit foods</div>;
}

function EditPlaces() {
  return <div>edit places</div>;
}

function Check({ table }) {
  return (
    <div className="check">
      {table ? (
        <div className="check-container">
          <p style={{ padding: "10px" }}>Masa {table}</p>
          <div>
            <CheckItem></CheckItem>
          </div>
          <div className="check-buttons">
            <button className="check-button check-button-pay">Öde</button>
            <button className="check-button check-button-delete">Sil</button>
          </div>
        </div>
      ) : (
        <>
          <div>Calc tables logic</div>
        </>
      )}
    </div>
  );
}

function CheckItem() {
  return (
    <div className="check-item">
      <p>2x</p>
      <p>Sushi Cucumber</p>
      <p className="check-item-price">20₺</p>
    </div>
  );
}

export default App;
