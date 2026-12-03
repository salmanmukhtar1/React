function Dashboard({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <p>Waad Gashay!</p> : <p>Fadlan Gal App-ka</p>}
      {isLoggedIn ? <p>yes true</p> : <p>no false</p>}
    </div>
  );
}

export default Dashboard;
