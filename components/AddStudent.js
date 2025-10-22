import {View, Text, Button, TextInput, Alert} from 'react-native'
import {useState} from 'react'
import axios from 'axios'
import styles from '../styles' 

export default function AddStudent({navigation}) {

    const [formData, setFormData] = useState({
        student_id: "",
        full_name: "",
        course: "",
        year_level: "",
    });
    
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (field, value) => {
        setFormData({...formData, [field]: value});
    };

    const handleSubmit = async () => {
        if (!formData.student_id || !formData.full_name || !formData.course || !formData.year_level) {
            Alert.alert("Validation Error", "All fields are required.");
            return;
        }

        setIsSubmitting(true); 

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/students/', formData); 
            
            setFormData({student_id: "", full_name: "", course: "", year_level: ""}); 
            
            Alert.alert("Success", "Registration Successful!");

            if (navigation && navigation.goBack) {
                navigation.goBack();
            }
            
        } catch (error) {
            console.error("Submission Error:", error);
            console.log("Server Response Data:", error.response?.data); 

            let errorMessage = "Submission failed. Please check the network connection.";

            if (error.response && error.response.data) {
                if (typeof error.response.data === 'string') {
                    errorMessage = error.response.data;
                } else if (typeof error.response.data === 'object') {
                    const errorMessages = Object.values(error.response.data).flat();
                    errorMessage = errorMessages.join('\n');
                }
            }
            
            Alert.alert("Error", errorMessage);
            
        } finally {
            setIsSubmitting(false); 
        }
    };

    return (
        <View style={styles.formScreen}> 
            <View style={styles.formContainer}>
                <Text style={styles.formHeader}>ADD STUDENT</Text>

                <TextInput
                style={styles.input}
                placeholder='Student ID'
                value={formData.student_id}
                onChangeText={(text) => handleChange('student_id', text)} 
                keyboardType='numeric'
                editable={!isSubmitting}
                />

                <TextInput
                style={styles.input}
                placeholder='Full Name'
                value={formData.full_name}
                onChangeText={(text) => handleChange('full_name', text)} 
                editable={!isSubmitting}
                />

                <TextInput
                style={styles.input}
                placeholder='Course'
                value={formData.course}
                onChangeText={(text) => handleChange('course', text)} 
                editable={!isSubmitting}
                />

                <TextInput
                style={styles.input}
                placeholder='Year Level'
                value={formData.year_level}
                onChangeText={(text) => handleChange('year_level', text)} 
                editable={!isSubmitting}
                />

                <View style={styles.submitButtonContainer}>
                    <Button 
                    title={isSubmitting ? 'Submitting...' : 'Submit'} 
                    onPress={handleSubmit}
                    disabled={isSubmitting}
                    color="#007bff"
                    />
                </View>
            </View>
        </View>
    );
}