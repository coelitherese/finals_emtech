import { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

export default function EditUserPage({ route, navigation }) {
const { user } = route.params;
const[first_name, setFirstName] = useState(user.first_name);
const[last_name, setLastName] = useState(user.last_name);
const[email, setEmail] = useState(user.email);
const[gender, setGender] = useState(user.gender);

const handleUpdate = () => {
    if (!first_name || !last_name || !email || !gender) {
        Alert.alert("Error", "All fields are required");
        return;
    }

    axios
        .put(`http://192.168.30.108:8000/registration/api/users/${user.id}/`, {
            first_name: first_name,
            last_name: last_name,
            email: email,
            gender: gender
        })
        .then(() => {
            Alert.alert("Success", "User updated successfully");
            navigation.goBack();
        })
        .catch((err) => {
            console.error(err);
            Alert.alert("Error", "Failed to update user");
        });
}
    return (
        <View>
            <Text>Edit User</Text>
            <TextInput
                value={first_name}
                onChangeText={setFirstName}
                placeholder="First Name"
            />
            <TextInput
                value={last_name}
                onChangeText={setLastName}
                placeholder="Last Name"
            />
            <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
            />
            <TextInput
                value={gender}
                onChangeText={setGender}
                placeholder="Gender"
            />
            <Button
                title="Update Records"
                onpress={handleUpdate}
            />
        </View>
    )
}    