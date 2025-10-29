import UserProvider from './contexts/UserContext';
import Profile from './components/Profile';

const App = () => {
  return (
    <UserProvider>
        <div className="mx-auto mt-8">
          <Profile />
        </div>
    </UserProvider>
  );
}

export default App
