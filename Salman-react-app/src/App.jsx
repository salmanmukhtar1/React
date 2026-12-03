import "./App.css";
import Greeting from "./components/Greeting";
import Header from "./components/Header";
import Counter from "./components/Counter";
import ThemeToggle from "./components/Themeswitcher";
import Clicker from "./components/Clicker";
import Inputer from "./components/Inputer";
import WelcomeMessage from "./components/WalcomeMessage";
import Dashboard from "./components/Dashboard";
import Notification from "./components/Notification";
import UserList from "./components/UserList";
import NameForm from "./components/NameForm";
import UncontrolledInput from "./components/UncontrolledInput";


function App() {
  return (
    <>
      <NameForm />
      <ThemeToggle />
      <UncontrolledInput />
      <UserList /> 
      <Header />
      <Dashboard isLoggedIn ={true}/>
      <Greeting name="Salman" surname="Mukhtar"/>
      <Notification hasNewMessages ={true}/>
      <WelcomeMessage isLoggedIn ={true}/>
      <Counter />
      <Clicker />
      <Inputer />
    </>
  );
}

export default App;
