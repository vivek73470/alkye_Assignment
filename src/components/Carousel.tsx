import axios from "axios";
import React, { useEffect, useState } from "react";
import "./carousel.css";

function Carousel() {
  const [data, setData] = useState([]);

  const getProduct = async () => {
    try {
      const resp = await axios.get(
        "https://alkyetest-738240239910.us-central1.run.app/myapp/list/"
      );
      setData(resp.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div className="carousel-container">

      {data.map((item: any) => (
        <div
          key={item.id}
          className="slide"
          style={{
            backgroundImage: `url(${item.image_url})`,
          }}
        >
          <div className="overlay">
            <p style={{ backgroundColor: '#000', width: 'fit-content', borderRadius: '20px', padding: '5px', textAlign: 'center' }}>
              <span style={{ color: '#fff' }}>Photography</span>
            </p>
            <h3>{item.title}</h3>
          </div>
        </div>
      ))}

    </div>
  );
}

export default Carousel;