import { Alert, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'

export default function MusicaScreen() {

  const [cancion, setCancion] = useState("")
  const [tiempo, setTiempo] = useState(0.0)
  const [genero, setGenero] = useState("")
  const [aceptar, setAceptar] = useState(false)

  function guardar() {
    
    if (aceptar && cancion.trim() != "") {
      Alert.alert("Mensaje", "Cancion Guardada")

    }
    else {
      Alert.alert("Error", "Se debe aceptar las condiciones")
    }
  }

  useEffect(() => {
    if (tiempo >= 6) {
      Alert.alert("Error", "Tiempo maximo es de 6 minutos")
    }
  }, [tiempo])

  return (
    <View>
      <Text>MusicaScreen</Text>

      <TextInput placeholder='Ingresar cancion' style={styles.input} onChangeText={(texto) => setCancion(texto)} />
      <TextInput placeholder='Ingresar tiempo' style={styles.input} onChangeText={(texto) => setTiempo(+texto)} />
      <TextInput placeholder='Ingresar genero' style={styles.input} onChangeText={(texto) => setGenero(texto)} />

      <Text>Acepta los términos</Text>
      <Switch value={aceptar} onValueChange={(valor) => setAceptar(valor)} />

      <Button title="Guardar" onPress={() => guardar()} />

    </View>
  )
}

const styles = StyleSheet.create({

  input: {
    fontSize: 30,
    margin: 5,
    backgroundColor: "#666"
  }
})