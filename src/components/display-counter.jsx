import { useSelector } from "react-redux";

const DisplayCounter = () => {
  // const counter = useSelector((store) => store.counter);
  const { counterVal } = useSelector((store) => store.counter);
  return <p className="lead mb-4">Counter Current Value: {counterVal}</p>;
};

export default DisplayCounter;
