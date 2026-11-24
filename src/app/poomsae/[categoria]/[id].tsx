import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { PoomsaeSections, type PoomsaeItem } from "@/data/poomsae";
import { useLocalSearchParams } from "expo-router";
import { ImageOff } from 'lucide-react-native';
import { Alert, Image, Linking, Pressable, ScrollView, StyleSheet, useWindowDimensions } from "react-native";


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
            Alert.alert(
                "Não foi possível abrir o vídeo",
                "Verifique sua conexão ou tente novamente mais tarde."
            );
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
                    <ThemedText style={[styles.poomsaeTitleDesc, { fontSize: subtitleSize }]}>Saiba mais sobre este Poomsae</ThemedText>
                    <ThemedText style={styles.poomsaeDesc}>{poomsaeFound.desc}</ThemedText>
                    {poomsaeFound.imagem ? (
                        <Image
                            source={poomsaeFound.imagem}
                            style={styles.poomsaeImage}
                            resizeMode="contain"
                        />
                    ) : (
                        <ThemedView style={styles.imagePlaceholder}>
                            <ImageOff />
                            <ThemedText>Imagem ainda não disponível.</ThemedText>
                        </ThemedView>
                    )}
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
        marginBottom: 8,
        lineHeight: 24,
        maxWidth: 700,
        alignSelf: "center",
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
    poomsaeImage: {
        width: "100%",
        height: 500,
        alignSelf: "center",
    },
    imagePlaceholder: {
        width: "100%",
        backgroundColor: "#C1C2C7",
        height: 500,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25
    }


});

