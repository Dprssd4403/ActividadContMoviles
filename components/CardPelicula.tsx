import { Button, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function CardPelicula(props: any) {
    //console.log(props.pelicula.titulo);
    const [verModal, setVerModal] = useState(false)

    return (
        <TouchableOpacity onPress={() => setVerModal(true)} style={styles.container}>
            <Text>{props.pelicula.titulo}</Text>
            <Image style={styles.img}
                source={{ uri: props.pelicula.enlaces.image }} />

            <Modal visible={verModal} transparent>
                <View style={styles.modal}>
                    <View style={styles.modalContainer}>
                        <Text>DETALLES</Text>
                        <Text>{props.pelicula.titulo}</Text>
                        <Image style={styles.imgModal}
                            source={{ uri: props.pelicula.enlaces.image }} />
                        <Button title='cerrar' onPress={() => setVerModal(false)} />
                    </View>
                </View>
            </Modal>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({

    container: {
        backgroundColor: "#96175dcb",
        height: 200,
        margin: 5
    },

    img: {
        height: "85%",
        width: "30%",
        resizeMode: 'center'
    },
     imgModal: {
        height: "100%",
        width: "50%",
        resizeMode: 'center'
    },

    modal: {
        backgroundColor: "#666666ec",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalContainer: {
        backgroundColor: "#a256d1ff",
        height: 400,
        width: "80%",
        borderRadius: 20,
        padding: 20
    }
})