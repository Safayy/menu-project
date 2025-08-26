//             nutritionalInfo = {calories:50cal, protein:20}
function MenuItem({ name, price, nutritionalInfo }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
        <NutritionalInfo nutritionalInfo={nutritionalInfo} />
      </p>
    </>
  );
}

//                nutrionalInfo
function NutritionalInfo({ nutritionalInfo }) {
  return (
    <div>
      <p>Calories: {nutritionalInfo?.calories}</p>
      <p>Protein: {nutritionalInfo?.protein}</p>
      <p>Carbs: {nutritionalInfo?.carbs}</p>
      <p>Fat: {nutritionalInfo?.fat}</p>
    </div>
  );
}

function Category({ title, foods }) {
  return (
    <div>
      <h2>{title}</h2>
      {foods}
    </div>
  );
}

const friedChicken = (
  <>
    <MenuItem
      name="2pc Fried Chicken set"
      price="RM 10.00"
      nutritionalInfo={{ calories: 540, protein: 20 }}
    />
    <MenuItem name="6 piece nuggets" price="RM 6.00" />
  </>
);

// export default function App(){
function App() {
  return (
    <>
      <h1>Uncle Haris Fried Chicken</h1>
      <Category title="Fried Chicken Saver Deals" foods={friedChicken} />
    </>
  );
}

export default App;
