import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import React from "react";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Pokemon from "./components/Pokemon";


class MyApp extends React.Component {
    render() {
        return (
            <View style={styles.container}>
                <Text style={{paddingTop: 50, textAlign: "center"}}>Kanto Starters</Text>
                <ScrollView style={styles.scroll}>
                    <Pokemon name="Bulbasaur" dex_number="001" dex_entry="For some time after its birth, it uses the nutrients that are packed into the seed on its back in order to grow." icon_name="file" pkmImg={require("./img/bulbasaur.png")} />
                    <Pokemon name="Charmander" dex_number="004" dex_entry="The flame on its tail shows the strength of its life-force. If Charmander is weak, the flame also burns weakly." icon_name="file" pkmImg={require("./img/charmander.png")} />
                    <Pokemon name="Squirtle" dex_number="007" dex_entry="After birth, its back swells and hardens into a shell. It sprays a potent foam from its mouth." icon_name="file" pkmImg={require("./img/squirtle.png")} />
                    <Pokemon name="Pikachu" dex_number="025" dex_entry="When it is angered, it immediately discharges the energy stored in the pouches in its cheeks." icon_name="file" pkmImg={require("./img/pikachu.png")} />
                    <Pokemon name="Eevee" dex_number="133" dex_entry="Its ability to evolve into many forms allows it to adapt smoothly and perfectly to any environment." icon_name="file" pkmImg={require("./img/eevee.png")} />
                </ScrollView>
            </View>
        );
    }
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'left',
        justifyContent: 'center',
    },
    scroll: {
        marginTop: 20,
        width: '100%',
        paddingHorizontal: 20,
        backgroundColor: '#eee'
    }
});

export default MyApp;