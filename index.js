import { registerRootComponent } from 'expo';
import { creatAppContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/screens/Home';

const navigator = createNativeStackNavigator(
    {
        Home: Home,
    },
    {
        intialRouteName: "Home",
        defaultNavigationOptions:{
            title:"index",
        },
    }
);

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(Home);

// export default creatAppContainer(navigator);


