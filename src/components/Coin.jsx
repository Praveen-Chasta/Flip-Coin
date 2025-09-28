import { useState } from "react";

const HeadImage =
  "https://media.geeksforgeeks.org/wp-content/uploads/20200916123059/SHalfDollarObverse2016head-200x200.jpg";
const TailImage =
  "https://media.geeksforgeeks.org/wp-content/uploads/20200916123125/tails-200x200.jpg";

const Coin = () => {
  const images = [HeadImage, TailImage];
  const [headCount, setHeadCount] = useState(0);
  const [tailCount, setTailCount] = useState(0);
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(0);

  const handleFlipOperation = () => {
    const randomNumber = Math.floor(Math.random() * images.length);

    const item = images[randomNumber];
    setNum(randomNumber);

    if (item === HeadImage) {
      setHeadCount((prev) => prev + 1);
      setCount((prev) => prev + 1);
    } else {
      setTailCount((prev) => prev + 1);
      setCount((prev) => prev + 1);
    }
  };

  return (
    <>
      <div className="coin-container">
        <h1>Flip The Coin</h1>
        <img src={images[num]} alt="coin" />
        <button onClick={handleFlipOperation}>Flip The Coin</button>
        <p>
          Total Flip : {count}, Head : {headCount}, Tail : {tailCount}
        </p>
      </div>
    </>
  );
};

export default Coin;
