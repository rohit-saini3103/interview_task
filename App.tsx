
import { useEffect, useState } from 'react';
import './src/utils/extensions';
import { getData, StorageKeys } from './src/utils/storage';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigator/RootNavigator';
import { UserProvider } from './src/context/UserProvider';
import { EventProvider } from './src/context/EventContext';
import { Appearance } from 'react-native';


function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Appearance.setColorScheme('light')
    const checkLogin = async () => {
      const storedUser = await getData(StorageKeys.token);
      setUser(storedUser);
      setLoading(false);
    };
    checkLogin();
  }, []);
  if (loading)
    return null;
  return (
    <UserProvider>
      <EventProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </EventProvider>
    </UserProvider>
  );
}



export default App;
