const Navbar = () => {

  const user = localStorage.getItem("user");

  return (

    <div>

      <h3>Welcome {user}</h3>

      <hr />

    </div>

  );

};

export default Navbar;