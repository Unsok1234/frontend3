import "./Header.css"

const Header = () => {
  return (
    <div className="Header"> {/* 👈 class="Header"가 아니라 <header> 태그입니다. */}
      <div>오늘은 📅</div>
      <h2>{new Date().toDateString()}</h2>
    </div>
  );
};

export default Header;