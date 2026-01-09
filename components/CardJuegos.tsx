import { StyleSheet, Text, View, Image, Modal, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'

export default function CardJuegos(props: any) {
    const [verModal, setverModal] = useState(false)
    return (
        <View style={{ flex: 1 }}>
            <TouchableOpacity style={styles.container} onPress={() => setverModal(true)}>
                <Image
                    style={styles.img}
                    source={{ uri: props.juego.imagen }}
                />
                <View>
                    <Text>{props.juego.titulo}</Text>
                    <Text>Plataforma: {props.juego.plataforma[0]}</Text>
                </View>
                <Modal visible={verModal} transparent>
                    <View style={styles.modal}>
                        <View style={styles.modalContainer}>
                            <Text>DETALLES</Text>
                            <Text>{props.juego.titulo}</Text>
                            <Image
                                style={styles.imgModal}
                                source={{ uri: props.juego.imagen }}
                                resizeMode="contain"
                            />
                            <TouchableOpacity
                                onPress={() => setverModal(false)}
                            >
                                <Text>CERRAR</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#2cbabecb",
        height: 200,
        margin: 5
    },

    img: {
        height: "85%",
        width: "30%",
        resizeMode: 'center'
    },
    imgModal: {
        height: "85%",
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
        backgroundColor: "#bdb039ff",
        height: 400,
        width: "80%",
        borderRadius: 20,
        padding: 20
    }
})