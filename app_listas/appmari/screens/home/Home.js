import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useState } from 'react';

import styles from './Estilo';

export default function Home ({ navigation }) {

    const usuarios = [
        {id: '1', nome: 'Leite' },
        {id: '2', nome: 'Arroz' },
        {id: '3', nome: 'feijão' },
        {id: '4', nome: 'Suco' },
        {id: '5', nome: 'Bolo' },
    ];

    return(
        <View style = {styles.container}>
            
            <Text style={styles.titulo}>Bem-Vindo!</Text>

            <Text style={styles.label}>Lista de compras: </Text>

            <FlatList
                data={usuarios}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View>
                        <Text style={styles.texto}>{item.nome}</Text>
                    </View>
                )}
            />

        </View>
    );
    
}