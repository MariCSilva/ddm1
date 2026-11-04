import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, Stylesheet, Alert } from 'react-native';

import styles from './Estilo';
import { verificarLogin } from '../funcaologin/funcao';

export default function Login ({ navigation }) {

    const[usuario, setUsuario] = useState('');
    const[senha, setSenha] = useState('');

    function fazerLogin() {
        if (verificarLogin(usuario, senha)) {
            navigation.navigate('Home');
        } else {
            Alert.alert(
                'Erro',
                'Usuário ou senha incorretos!'
            );
        }
    }
    
    return (
        <View styles={styles.coontainer}>
            <Image
                source={{
                    uri: 'https://reactnative.dev/doc/assets/p_cat1.png'
                }}
                style={styles.imagem}
            />

            <Text style={styles.titulo}>Login</Text>

            <Text style={styles.label}>Usuário</Text>

            <TextInput
                placeholder="Digite seu usuário"
                style={styles.input}
                value={usuario}
                onChangeText={setUsuario}
            />

            <Text style={styles.label}>Senha</Text>

            <TextInput
                placeholder="Digite sua senha"
                style={styles.input}
                secureTextEntry={true}
                value={senha}
                onChangeText={setSenha}
            />

            <View style={styles.botao}>
                <Button
                    title="Entrar"
                    onPress={fazerLogin}
                    color="#007AFF"
                />
            </View>

        </View>
    );
}