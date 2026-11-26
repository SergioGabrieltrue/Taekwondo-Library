import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { PoomsaeSections, type PoomsaeItem } from "@/data/poomsae";
import { useLocalSearchParams } from "expo-router";
import { ImageOff } from 'lucide-react-native';
import { Alert, Image, Linking, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";


export default function PoomsaeDetails() {
    const { width, height } = useWindowDimensions()
    const titleSize = width < 400 ? 36 : width < 800 ? 42 : 48;
    const subtitleSize = width < 400 ? 22 : width < 800 ? 26 : 30;

    const { id, categoria } = useLocalSearchParams()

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
                    <ThemedView style={styles.poomsaeHeader}>
                        <ThemedText style={
                            [styles.poomsaeTitle, {
                                fontSize: titleSize,
                                lineHeight: titleSize * 1.2
                            }
                            ]
                        }>{poomsaeFound.nome}</ThemedText>
                        <ThemedText style={styles.poomsaeDef}>{`Significado • ${poomsaeFound.significado}`}</ThemedText>
                    </ThemedView>
                    <ThemedText style={[styles.poomsaeTitleDesc, { fontSize: subtitleSize, lineHeight: subtitleSize * 1.2 }]}>Saiba mais sobre este Poomsae</ThemedText>
                    <ThemedText style={styles.poomsaeDesc}>{poomsaeFound.desc}</ThemedText>
                    {poomsaeFound.imagem ? (
                        <View style={styles.imageContainer}>
                            <Image
                                source={poomsaeFound.imagem}
                                style={styles.poomsaeImage}
                                resizeMode="contain"
                            />
                        </View>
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
                        (<ThemedText style={styles.poomsaeNotLink}>Vídeo indisponível</ThemedText>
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
    poomsaeHeader: {
        backgroundColor: "#55565B",
        padding: 16,
        gap: 8,
        borderRadius: 25,
    },

    poomsaeDef: {
        textTransform: "uppercase",
        fontWeight: "bold"
    },
    poomsaeTitle: {
        fontFamily: "monospace",
        fontWeight: "bold"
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

    poomsaeNotLink: {
        padding: 16,
        margin: 8,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#919297",
    }
    ,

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
    imageContainer: {
        width: "100%",
        aspectRatio: 1,
        alignSelf: "center",
    },

    poomsaeImage: {
        width: "100%",
        height: "100%",
    },
    imagePlaceholder: {
        width: "100%",
        backgroundColor: "#C1C2C7",
        aspectRatio: 1,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25
    }


});

