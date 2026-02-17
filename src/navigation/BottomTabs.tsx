import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import ProductScreen from "../screens/ProductScreen";
import CartScreen from "../screens/CartScreen";
import Ionicons from "@expo/vector-icons/Ionicons";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ tabBarLabelStyle: { color: "#4E61D3", fontSize: 14 } }}
    >
      <Tab.Screen
        options={{
          tabBarIcon: () => (
            <Ionicons name="home" size={22} color={"#4E61D3"} />
          ),
          title: "Home",
        }}
        name="HomeScreen"
        component={HomeScreen}
      />
      <Tab.Screen
        options={{
          tabBarIcon: () => (
            <Ionicons name="albums" size={22} color={"#4E61D3"} />
          ),
          title: "Products",
        }}
        name="ProductScreen"
        component={ProductScreen}
      />
      <Tab.Screen
        options={{
          tabBarIcon: () => <Ionicons name="bag" size={22} color={"#4E61D3"} />,
          title: "Cart",
        }}
        name="CartScreen"
        component={CartScreen}
      />
    </Tab.Navigator>
  );
}
