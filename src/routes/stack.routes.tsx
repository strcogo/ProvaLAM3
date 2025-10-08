import { createStackNavigator } from "@react-navigation/stack";
import { ScreenCadastro, ScreenLogin, ScreenHome } from "../screens";

const {Navigator, Screen} = createStackNavigator();

export function StackRoutes(){
    return(
        <Navigator initialRouteName="Cadastro">
            <Screen 
                name="Cadastro"
                component={ScreenCadastro}
                options={{
                    headerShown: false,
                }}
            />
            <Screen
                name="Login"
                component={ScreenLogin}
                options={{
                    headerShown: false,
                }}
            />
            <Screen
                name="Home"
                component={ScreenHome}
                options={{
                    headerShown: false,
                }}
            />
        </Navigator>
    );
};