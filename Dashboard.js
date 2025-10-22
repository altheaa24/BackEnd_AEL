import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Homepage from './components/Homepage';
import StudentList from './components/StudentList';
import AddStudent from './components/AddStudent';

const Stack=createNativeStackNavigator();

export default function Dashboard(){
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={Homepage}/>
                <Stack.Screen name="StudentList" component={StudentList}/>
                <Stack.Screen name="AddStudent" component={AddStudent}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}