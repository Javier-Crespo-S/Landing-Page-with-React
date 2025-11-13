import './App.css'
import { useState, useEffect } from 'react'
import { FaArrowLeft, FaArrowRight, FaHome, FaBell, FaHeart, FaUser } from "react-icons/fa";


const WELCOMETITLE = 'Welcome and explore a travelling world!';

const FILTER_BUTTON_DATA = ['All', 'Popular', 'New!', 'Promotions'];

const DESTINATION_LIST = [
  { city: 'Paris', img: '/src/assets/Images/imgParis.jpg', liked: false },
  { city: 'New York', img: '/src/assets/Images/imgNewYork.jpg', liked: false },
  { city: 'Tokyo', img: '/src/assets/Images/imgTokyo.jpg', liked: false },
  { city: 'Sydney', img: '/src/assets/Images/imgSydney.jpg', liked: false },
  { city: 'London', img: '/src/assets/Images/imgLondon.jpg', liked: false },
  { city: 'Rome', img: '/src/assets/Images/imgRome.jpg', liked: false },
  { city: 'Barcelona', img: '/src/assets/Images/imgBarcelona.jpg', liked: false},
  { city: 'Rio de Janeiro', img: '/src/assets/Images/imgRio.jpg', liked: false},
  { city: 'Madrid', img: '/src/assets/Images/imgMadrid.jpg', liked: false},
  { city: 'Bogotá', img: '/src/assets/Images/imgBogota.jpg', liked: false}
];

const Banner = () => {
  const [showPromo, setShowPromo] = useState(true);
  
  useEffect(() => {
  const timer = setTimeout(() => setShowPromo(false), 8000);
  return () => clearTimeout(timer);
}, []);

const bannerStyle = {
  backgroundColor: '#ffcc00',
  padding: '5px',
  textAlign: 'center',
  fontWeight: 'bold',
  borderRadius: '35px',
  width: '80%',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
};

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      marginBottom: '1rem', 
      flexdirection: 'column', 
      alignItems: 'center' 
      }}>
      {showPromo && <div className="promo-banner" style={bannerStyle}> Special offer: Get 15% off when you subscribe to our newsletter!  <p><button onClick={alert}>Subscribe!</button> </p> </div>}
    </div>
  );
}

const Heading = () => {

  const headingStyle = {
    textAlign: 'center',
    fontSize: '2.9rem',
    margin: '1rem 0',
    color: '#000000ff',
    fontWeight: 'bold',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    display: 'inline-block',                     
    padding: '0.3rem 1rem',                      
    borderRadius: '15px'                       
  };
  return <h1 style={headingStyle}>{WELCOMETITLE}</h1>;
}

const SearchBar = () => {

  const searchBarStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "2rem",
    marginBottom: "2rem",
    gap: "10px",
  };

  const inputStyle = {
    width: "400px",
    padding: "12px 16px",
    borderRadius: "25px",
    border: "1px solid #dbff79ff",
    backgroundColor: "#f0f0f0",
    fontSize: "16px",
    outline: "none",
    transition: "all 0.3s ease",
    color: "#333",
  };

  const inputFocusStyle = {
    borderColor: "#d6e45cff",
    backgroundColor: "#ffffff",
    boxShadow: "0 0 8px rgba(0, 119, 255, 0.2)",
  };

  const buttonStyle = {
    padding: "12px 20px",
    borderRadius: "25px",
    border: "none",
    backgroundColor: "#c3d61a",
    color: "black",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  };

  const buttonHoverStyle = {
    backgroundColor: "#828f11ff",
  };

  const [isFocused, setIsFocused] = useState(false);
  const [isHover, setIsHover] = useState(false);

  return (
    <div style={searchBarStyle}>
      <input
        type="text"
        placeholder="Search destinations..."
        style={{
          ...inputStyle,
          ...(isFocused ? inputFocusStyle : {}),
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <button
        style={{
          ...buttonStyle,
          ...(isHover ? buttonHoverStyle : {}),
        }}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
      >
        🔍 Search
      </button>
    </div>
  );
};

const FilterButtonList = () => {
  const [list, setList] = useState(FILTER_BUTTON_DATA);

  const buttonStyle = {
    margin: '10px 5px',
    padding: '10px 15px',
    borderRadius: '20px',
    border: 'none',
    backgroundColor: '#b8c487ff',
    color: 'white',
    cursor: 'pointer',
    gap: '100px',
    color: '#333',
    fontWeight: 'bold'
  };

  return (
    <div >
      {list.map((label, index) => (
        <button style={buttonStyle} key={index}>{label}</button>
      ))}
    </div>
  );
}

const DestinationContainer = ({ destinations, setDestinations }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 4;

  const setLike = (index) => {
    const updatedList = destinations.map((dest, i) =>
      i === index ? { ...dest, liked: !dest.liked } : dest
    );
    setDestinations(updatedList);
  };

  const showNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + 1 <= destinations.length - visibleCount
        ? prevIndex + 1
        : prevIndex
    );
  };

  const showPrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex - 1 >= 0 ? prevIndex - 1 : prevIndex
    );
  };

  const buttonStyle = {
    backgroundColor: "#ff3b3b",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    color: "white",
    cursor: "pointer",
    marginBottom: "10px",
  };

  const navButtonStyle = {
    backgroundColor: "#222",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    cursor: "pointer",
    fontSize: "18px",
  };

  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
  };

  const listStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    justifyContent: "center",
    padding: 0,
    margin: 0,
  };

  const itemStyle = {
    backgroundColor: "#c3d61a",
    padding: "10px",
    borderRadius: "8px",
    fontWeight: "bold",
    textAlign: "center",
    width: "150px",
    listStyle: "none",
  };

  const imgStyle = {
    width: "100%",
    borderRadius: "5px",
  };

  const visibleDestinations = destinations.slice(
    currentIndex,
    currentIndex + visibleCount
  );

  return (
    <div style={containerStyle}>
      <button onClick={showPrev} style={navButtonStyle}>
        <FaArrowLeft />
      </button>

      <ul style={listStyle}>
        {visibleDestinations.map(({ city, img, liked }, index) => (
          <li key={index} style={itemStyle}>
            <img src={img} alt={city} style={imgStyle} />
            <p>{city}</p>
            <button
              style={{
                ...buttonStyle,
                backgroundColor: liked ? "#ff6b81" : "#ff3b3b",
              }}
              onClick={() => setLike(currentIndex + index)}
            >
              {liked ? "❤️ Liked" : "🤍 Like"}
            </button>
          </li>
        ))}
      </ul>

      <button onClick={showNext} style={navButtonStyle}>
        <FaArrowRight />
      </button>
    </div>
  );
};

const Footer = ({ totalLikes })  => {

  const footerStyle = {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#c3d61aff",
    padding: "12px 0",
    position: "fixed",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "60%",
    boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
    borderRadius: "15px 15px 0 0",
    zIndex: 100,
  };

  const iconContainer = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    cursor: "pointer",
    color: "#333",
  };

  const labelStyle = {
    fontSize: "12px",
    marginTop: "4px",
  };

  const badgeStyle = {
    backgroundColor: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "10px",
    position: "absolute",
    top: "-5px",
    right: "-10px",
  };

  return (
    <div style={footerStyle}>
      <div style={iconContainer}>
        <FaHome size={24} />
        <span style={labelStyle}>Home</span>
      </div>

      <div style={iconContainer}>
        <FaBell size={24} />
        <span style={labelStyle}>Notifications</span>
      </div>

      <div style={{ ...iconContainer, position: "relative" }}>
        <FaHeart size={24} color="#ff3b3b" />
        {totalLikes > 0 && <span style={badgeStyle}>{totalLikes}</span>}
        <span style={labelStyle}>Favorites</span>
      </div>

      <div style={iconContainer}>
        <FaUser size={24} />
        <span style={labelStyle}>Profile</span>
      </div>
    </div>
  );
};



function App() {
  const [destinations, setDestinations] = useState(DESTINATION_LIST);
  const [totalLikes, setTotalLikes] = useState(0);

  useEffect(() => {
    const likes = destinations.reduce((sum, dest) => sum + (dest.liked ? 1 : 0), 0);
    setTotalLikes(likes);
  }, [destinations]);

  return (
    <>
      <Banner />
      <Heading />
      <SearchBar />
      <FilterButtonList />
      <DestinationContainer destinations={destinations} setDestinations={setDestinations} />
      <Footer totalLikes={totalLikes} />
    </>
  );
}


export default App
