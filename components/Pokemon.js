import React from 'react';
import { View, Text, Image } from 'react-native';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const Pokemon = ({ name, dex_entry, dex_number, icon_name, pkmImg }) => (
    <View>
        <Image source = {pkmImg} style={{width: '100%', height: 400}} />
        <Text style={{fontSize:18, fontWeight:"bold"}}><FontAwesome6 name={icon_name} size={20} color="#B23B23" /> {name} #{dex_number}</Text>
        <Text style={{paddingBottom: 30}}>{dex_entry}</Text>
    </View>
);

export default Pokemon;