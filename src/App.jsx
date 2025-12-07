import { useDispatch, useSelector } from "react-redux";

function App() {
  const counter = useSelector((state) => state.value);
  const toggelShow = useSelector((state) => state.showtoggle);
  const dispatch = useDispatch();

  const increment = () => {
    const action = { type: "increment", payload: 3 };
    dispatch(action);
  };

  const discrement = () => {
    const action = { type: "discrement", payload: 4 };
    dispatch(action);
  };

  const handeltoggle = () => {
    dispatch({ type: "toggle" });
  };
  return (
    <>

      <button onClick={handeltoggle}>Show/hide</button>
      {toggelShow && (
        <>
          <h1> Counter:{counter}</h1>
          <button onClick={increment}>Increment</button>

          <button onClick={discrement}>Discrement</button>
        </>
      )}
    </>
  );
}

export default App;
