// styles.js

import { StyleSheet } from 'react-native';

export default StyleSheet.create({

    // ===================================
    // GLOBAL / SCREEN STYLES
    // ===================================

    // Used for the outermost <View> on screens like HomePage
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f8f9fa', // Light, neutral background
        alignItems: 'center',
        justifyContent: 'flex-start',
    },

    // Style for main headers (e.g., "HOMEPAGE")
    headerText: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#007bff', // Primary blue accent color
        marginBottom: 30,
        marginTop: 10,
    },

    // ===================================
    // HOMEPAGE STYLES
    // ===================================

    // Container for each button to control size and spacing
    buttonContainer: {
        width: '70%', // Make buttons moderately wide
        marginVertical: 10,
        borderRadius: 8,
        overflow: 'hidden',
        // Note: Button color is set directly in HomePage.js
    },


    // ===================================
    // ADD STUDENT (FORM) STYLES
    // ===================================

    // Used for the outermost <View> on the AddStudent screen
    formScreen: {
        flex: 1,
        backgroundColor: '#ffffff', // Clean white background for the form
        padding: 20,
    },
    
    // Header specifically for the form ("ADD STUDENT")
    formHeader: {
        fontSize: 26,
        fontWeight: '700',
        color: '#343a40', // Dark text color
        textAlign: 'center',
        marginBottom: 30,
        marginTop: 10,
    },

    // Style for all TextInput components
    input: {
        height: 50,
        borderColor: '#ced4da', // Light border
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
        backgroundColor: '#f8f9fa', // Very light background for contrast
        color: '#495057', // Input text color
    },

    // Container for the Submit button (same as buttonContainer but can be styled differently)
    submitButtonContainer: {
        marginTop: 20,
        borderRadius: 8,
        overflow: 'hidden',
    },


    // ===================================
    // STUDENT LIST STYLES
    // ===================================

    // Used for the outermost <View> on the StudentList screen
    listContainer: {
        flex: 1,
        paddingHorizontal: 10,
        backgroundColor: '#e9ecef', // Slightly darker list background
    },

    // Header specifically for the list ("STUDENT LIST")
    listHeader: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingVertical: 15,
        marginBottom: 10,
        backgroundColor: '#ffffff',
        color: '#007bff', // Matches the main accent color
        borderBottomWidth: 1,
        borderBottomColor: '#dee2e6',
    },

    // Style for each student item/card in the list
    studentItem: {
        backgroundColor: '#ffffff',
        padding: 15,
        marginVertical: 8,
        marginHorizontal: 5,
        borderRadius: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#28a745', // Secondary green accent for list items
        elevation: 3, // Shadow for Android
        shadowColor: '#000', // Shadow for iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
    },

    // Style for the main full name text
    studentFullName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#343a40',
        marginBottom: 6,
    },

    // Style for the Student ID
    studentIDField: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6c757d', // Muted text for ID
        marginBottom: 6,
    },

    // General style for Course and Year Level text
    studentData: {
        fontSize: 16,
        color: '#495057',
        marginBottom: 2,
    },
});