import { Alert, Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Switch, TextInput } from 'react-native-gesture-handler'

export default function FormularioScreen() {

    const [nombre, setNombre] = useState("")
    const [edad, setEdad] = useState(0)
    const [genero, setGenero] = useState(false)

    function mensaje() {
        let gen = "Masculino"
        if (genero){
            gen = "Femenino";

        }

        Alert.alert("Mensaje", `El usuario ${nombre} con ${edad} años y genero ${genero} se ha registrado`)
        // alert("Se ha guardado la informacion") -> Web
    }
    return (
        <View style={styles.fila}>
            <Text>FormularioScreen</Text>
            <TextInput
                placeholder='Ingresa Nombre'
                onChangeText={(texto) => setNombre(texto)}
                style={styles.input}
            />
            <TextInput
                placeholder='Ingresa Nombre'
                onChangeText={(texto) => setEdad(+texto)}
            />
            <View style={styles.fila}>
                <Text>Genero (M)</Text>
                <Switch value={genero}
                    onValueChange={(valor) => setGenero(valor)} />
            </View>
            <View style={styles.fila}>
                <Text>Genero (F)</Text>

            </View>

            <Button title='Guardar' onPress={mensaje} />
        </View>
    )
}

const styles = StyleSheet.create({
    fila: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    input: {
        backgroundColor: '#6666',
        fontSize: 20,
        margin: 5
    }
})