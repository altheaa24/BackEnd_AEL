import {View, Text, FlatList, StyleSheet} from 'react-native';
import axios from 'axios';
import { useState, useEffect } from 'react';
// Assuming your styles file is in a parent directory named 'styles.js'
import styles from '../styles'; 

export default function StudentList() {
    const [users, setUsers] = useState([]);
    
    // ... (useEffect logic remains the same)
    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/students/')
        .then(res => {
            setUsers(res.data);
        })
        .catch((err) => {
            console.error(err);
        })
    }, []);

    return (
        // Apply the main container style
        <View style={styles.listContainer}>
            {/* Apply the header style */}
            <Text style={styles.listHeader}>STUDENT LIST</Text>
            
            <FlatList 
                data={users}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    // Apply the style for each item container
                    <View style={styles.studentItem}>
                        {/* Apply the style for the student's full name */}
                        <Text style={styles.studentFullName}>{item.full_name}</Text>
                        
                        {/* Apply the style for the student ID */}
                        <Text style={styles.studentIDField}>Student ID: {item.student_id}</Text>
                        
                        {/* Apply the general data style for course and year level */}
                        <Text style={styles.studentData}>Course: {item.course}</Text>
                        <Text style={styles.studentData}>Year Level: {item.year_level}</Text>
                    </View>
                )}/>
        </View>
    );
}