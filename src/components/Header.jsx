import chefhead from "../assets/chef-head.png";


function Header() {
  return (
    <header>
      <img src={chefhead} alt="chef" />
      <h1>Chef Claude</h1>
    </header>
  );
}

export default Header;
