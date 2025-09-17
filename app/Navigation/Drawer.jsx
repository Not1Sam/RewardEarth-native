import * as React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from '../pages/Home.jsx';
import Account from '../pages/Account.jsx';
import PrivacyPolicy from '../pages/Privacy-Policy.jsx';
import BugReport from '../pages/Bug-Report.jsx';
import DrawerContent from '../Components/DrawerContent.jsx';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#fff',
          width: 240,
        },
      }}
    >
      <Drawer.Screen name="Home" component={Home} />
      <Drawer.Screen name="Account" component={Account} />
      <Drawer.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Drawer.Screen name="BugReport" component={BugReport} />
    </Drawer.Navigator>
  );
}

export default DrawerNavigator;