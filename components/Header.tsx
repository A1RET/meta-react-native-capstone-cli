import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

import { useContext } from 'react';
import { Image, View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import AuthContext from '../context/AuthContext';

export default function Header() {
    const { user } = useContext(AuthContext);
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    function getUserFirstLetters() {
        return user?.firstName?.[0] || '' + user?.lastName?.[0] || '';
    }

    return (
        <Pressable onPress={() => navigation.navigate('profile')}>
            {user?.photo ? (
                <Image style={styles.avatar} resizeMode="cover" source={{ uri: user.photo }} />
            ) : (
                user?.firstName && (
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{getUserFirstLetters()}</Text>
                    </View>
                )
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    avatar: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '50%',
        backgroundColor: '#EDEFF1',
        width: 36,
        height: 36,
    },
    avatarText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
});
