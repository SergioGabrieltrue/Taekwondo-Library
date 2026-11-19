import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { PoomsaeSections, type PoomsaeItem } from "@/data/poomsae";
import { useLocalSearchParams } from "expo-router";
import { Alert, Linking, Pressable, ScrollView, StyleSheet, useWindowDimensions } from "react-native";



export default function PoomsaeDetails() {
    const { width, height } = useWindowDimensions()
    const titleSize = width < 400 ? 36 : width < 800 ? 42 : 48;
    const subtitleSize = width < 400 ? 22 : width < 800 ? 26 : 30;

    const { id, categoria } = useLocalSearchParams()

    console.log(width, height)

    function validateCategory(categoria: string): PoomsaeItem[] | null {
        if (categoria === "coloridas") {
            return PoomsaeSections.coloridas.data
        }

        else if (categoria === "pretas") {
            return PoomsaeSections.pretas.data
        }

        else {
            return null
        }
    }

    const poomsaeData = typeof categoria === "string" ? validateCategory(categoria) : null
    const idNumber = typeof id === "string" ? parseInt(id, 10) : NaN

    const poomsaeFound = poomsaeData === null ? undefined : Number.isNaN(idNumber) ? undefined : poomsaeData.find((poomsae) => poomsae.id === idNumber)

    const handlePress = async (url: string | undefined) => {
        try {
            if (!url) {
                Alert.alert("Vídeo indisponível", "Este conteúdo ainda não possui um vídeo.");
                return;
            }
            await Linking.openURL(url);
        }
        catch (err) {
            Alert.alert(`A URL deste conteúdo não está ativa ou disponível: ${url}`);
        }
    }

    if (poomsaeData === null) {
        return <ThemedText>Categoria não encontrada</ThemedText>;
    }

    return (
        poomsaeFound === undefined ?
            <ThemedText>Poomsae não listado</ThemedText> :
            <ScrollView contentContainerStyle={{
                padding: 16
            }}>
                <ThemedView style={styles.poomsaeContainer}>
                    <ThemedText style={[styles.poomsaeTitle, { fontSize: titleSize }]}>{poomsaeFound.nome}</ThemedText>
                    <ThemedText style={styles.poomsaeDef} type="smallBold">{`Significado: ${poomsaeFound.significado}`}</ThemedText>
                    <ThemedText style={[styles.poomsaeTitleDesc, {fontSize: subtitleSize}]}>Saiba mais sobre este Poomsae</ThemedText>
                    <ThemedText style={styles.poomsaeDesc}>{poomsaeFound.desc}</ThemedText>
                    {poomsaeFound.videoUrl
                        ? (
                            <Pressable
                                style={({ pressed }) => [
                                    styles.poomsaeLink,
                                    pressed && styles.poomsaeLinkPressed
                                ]}
                                onPress={() => handlePress(poomsaeFound.videoUrl)}>
                                <ThemedText>
                                    {`\u25B6 Assista ao vídeo`}
                                </ThemedText>
                            </Pressable>) :
                        (<ThemedText>Vídeo indisponível</ThemedText>
                        )}

                </ThemedView>
            </ScrollView>
    )
}

const styles = StyleSheet.create({
    poomsaeContainer: {
        width: "100%",
        maxWidth: 800,
        alignSelf: "center",
        padding: 16,
    },

    poomsaeLink: {
        padding: 16,
        margin: 8,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fa2626",
        elevation: 4,
    },

    poomsaeLinkPressed: {
        backgroundColor: "#fc4e4e",
        opacity: 0.75,
    },
    poomsaeDef: {
        marginHorizontal: 16,
        textTransform: "uppercase",
    },
    poomsaeTitle: {
        marginVertical: 24,
        marginHorizontal: 16
    },
    poomsaeTitleDesc: {
        marginVertical: 16,
        marginHorizontal: 16,

    },
    poomsaeDesc: {
        marginLeft: 16,
        marginBottom: 16,
        lineHeight: 24,
        maxWidth: 700,
        alignSelf: "center"
    },

});

