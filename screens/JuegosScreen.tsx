import { StyleSheet, Text, View, FlatList, Switch } from 'react-native'
import React, { useEffect, useState } from 'react'
import CardJuegos from '../components/CardJuegos'

export default function JuegosScreen() {
  const URL = "https://jritsqmet.github.io/web-api/videojuegos.json"
  const [juegos, setjuegos] = useState([])
  const [horizontal, setHorizontal] = useState(false)


  useEffect(() => {
    async function leer() {
      try {
        const resp = await fetch(URL);
        const json = await resp.json();
        setjuegos(json.videojuegos); // Acceso a la clave correcta del JSON
      } catch (err) {
        console.log(err);
      }
    }
    leer()
  }, [])

  return (
    <View style={styles.container}>
      <Switch value={horizontal}
      onValueChange={(valor) => setHorizontal(valor)}/>
      <FlatList
        data={juegos}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }: any) => (
          <CardJuegos juego={item} />
        )}
        horizontal={horizontal}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  }
})