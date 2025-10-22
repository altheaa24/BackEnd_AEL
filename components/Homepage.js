import React from 'react'
import {View, Text, Button} from 'react-native'
// Assuming '../styles' correctly points to the styles.js file
import styles from '../styles' 

export default function HomePage ({navigation}) { 
    return (
        // 1. Apply the main 'container' style to the outermost View
        <View style={styles.container}>
            {/* 2. Apply the 'headerText' style to the Text component */}
            <Text style={styles.headerText}>HOMEPAGE</Text>

            {/* 3. Apply the 'buttonContainer' style */}
            <View style={styles.buttonContainer}>
                <Button 
                title='View Students'
                onPress={() => navigation.navigate('StudentList')} 
                // Note: The color of the button can be changed with the 'color' prop
                color="#007bff" 
                />
            </View>

            {/* 4. Apply the 'buttonContainer' style */}
            <View style={styles.buttonContainer}>
                <Button 
                title='Add Student'
                onPress={() => navigation.navigate('AddStudent')} 
                // Note: The color of the button can be changed with the 'color' prop
                color="#28a745" 
                />
            </View>
        </View>
    ); 
}