import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useState } from 'react';

import styles from './Estilo';

export default function Home ({ navigation }) {

    const usuarios = [
        {id: '1', nome: 'Jõao' },
        {id: '2', nome: 'Maria' },
        {id: '3', nome: 'Pedro' },
        {id: '4', nome: 'Ana' },
        {id: '5', nome: 'Carlos' },
    ];

    return(
        <View style = {styles.container}>
            
            <Text style={styles.titulo}>Bem-Vindo!</Text>

            <Text style={styles.texto}>Lista de usuários: </Text>

            <FlatList
                data={usuarios}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View>
                        <Text style={styles.label}>{item.nome}</Text>
                    </View>
                )}
            />

        </View>
    );
    
}