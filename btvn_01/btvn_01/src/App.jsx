import Greeting from "./component/Greeting.jsx";
import UserProfile from "./component/UserProfile.jsx";
import ProductList from "./component/ProductList.jsx";
import JobPosting from "./component/JobPosting.jsx";
import react from "./assets/react.svg"
import Dashboard from "./component/Dashboard.jsx";

function App() {

  const products = [
    { id: 1, name: "Laptop", price: 1500 },
    { id: 2, name: "Mouse", price: 20, inStock: false },
  ];

  const handleAddToCart = (id) => {
    alert(`Add product: ${id}`);
  };

  return (
    <>
      <Greeting />
      <hr></hr>
      <UserProfile name="Huy" age={21} job="IT" isPremium={true} />
      <UserProfile name="Lợi" age={4} job="baby" isPremium={false} />
      <hr></hr>
      <ProductList products={products} onAddToCart={handleAddToCart} />
      <hr></hr>
      <JobPosting
        title="Frontend Developer"
        company={{ name: "FPT", logo: react }}
        type="fulltime"
        salary={{ min: 1000, max: 2000, currency: "USD" }}
        skills={["React", "JavaScript", "CSS"]}
        onApply={() => alert("Applied!")}
      />
      <hr></hr>
      <Dashboard />
    </>
  )
}

export default App;