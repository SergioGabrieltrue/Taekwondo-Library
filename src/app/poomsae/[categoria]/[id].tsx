import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Fonts, MaxContentWidth, Spacing } from "@/constants/theme";
import { PoomsaeSections, type PoomsaeItem } from "@/data/poomsae";
import { useTheme } from "@/hooks/use-theme";
import { Stack, useLocalSearchParams } from "expo-router";
import { ImageOff, Play, VideoOff } from 'lucide-react-native';
import { Alert, Image, Linking, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";




export default function PoomsaeDetails() {
    const { width } = useWindowDimensions()
    const titleSize = width < 400 ? 36 : width < 800 ? 42 : 48;
    const subtitleSize = width < 400 ? 22 : width < 800 ? 26 : 30;

    const theme = useTheme();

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
        <>
            <Stack.Screen options={
                {
                    title: "Detalhes do Poomsae",
                    headerStyle: {
                        backgroundColor: theme.primary
                    },
                    headerTintColor: theme.onPrimary
                }
            } />

            {poomsaeFound === undefined ? (
                <ThemedText>Poomsae não listado</ThemedText>
            ) : (
                <ScrollView contentContainerStyle={{
                    padding: Spacing.three
                }}>
                    <ThemedView style={styles.poomsaeContainer}>
                        <ThemedView type="primary" style={styles.poomsaeHeader}>
                            <ThemedText style={
                                [styles.poomsaeTitle, {
                                    fontSize: titleSize,
                                    lineHeight: titleSize * 1.2,
                                    color: theme.onPrimary
                                }
                                ]
                            }>{poomsaeFound.nome}</ThemedText>
                            <ThemedText style={[styles.poomsaeDef, { color: theme.onPrimary }]}>{`Significado • ${poomsaeFound.significado}`}</ThemedText>
                        </ThemedView>
                        <View style={styles.descriptionContainer}>
                            <ThemedText style={[styles.poomsaeTitleDesc, { fontSize: subtitleSize, lineHeight: subtitleSize * 1.2 }]}>
                                Sobre este Poomsae
                            </ThemedText>
                            <ThemedText style={styles.poomsaeDesc}>{poomsaeFound.desc}</ThemedText>
                        </View>

                        <View style={styles.imageContainer}>
                            {poomsaeFound.imagem ? (
                                <Image
                                    source={poomsaeFound.imagem}
                                    style={styles.poomsaeImage}
                                    resizeMode="contain"
                                />

                            ) : (
                                <ThemedView type="backgroundElement" style={styles.imagePlaceholder}>
                                    <ImageOff size={40} color={theme.textSecondary} />
                                    <ThemedText style={styles.placeholderTitle}>Imagem ainda não disponível.</ThemedText>
                                    <ThemedText style={[styles.placeholderDescription, { color: theme.textSecondary }]} type="small">Este poomsae ainda não possui uma imagem</ThemedText>
                                </ThemedView>
                            )}
                        </View>
                        {poomsaeFound.videoUrl
                            ? (
                                <Pressable
                                    style={({ pressed }) => [
                                        styles.poomsaeLink, styles.videoButton,
                                        { backgroundColor: pressed ? theme.primaryPressed : theme.primary, }
                                    ]} accessibilityHint="Abre o vídeo demonstrativo de Poomsae" accessibilityRole="button"
                                    onPress={() => handlePress(poomsaeFound.videoUrl)}>
                                    <Play size={18} color={theme.onPrimary}></Play>
                                    <ThemedText style={{ color: theme.onPrimary }}>Assista ao vídeo</ThemedText>
                                </Pressable>) :
                            (<ThemedView type="backgroundElement" style={styles.poomsaeLink}>
                                <VideoOff size={18} color={theme.textSecondary}></VideoOff>
                                <ThemedText style={{ color: theme.textSecondary }}>Vídeo indisponível</ThemedText>
                            </ThemedView>
                            )}
                    </ThemedView>
                </ScrollView>
            )}
        </>
    )
}

const styles = StyleSheet.create({
    poomsaeContainer: {
        width: "100%",
        maxWidth: MaxContentWidth,
        alignSelf: "center",
        gap: Spacing.four,
    },
    poomsaeHeader: {
        padding: Spacing.three,
        gap: Spacing.two,
        borderRadius: 25,
    },

    poomsaeDef: {
        textTransform: "uppercase",
        fontWeight: "bold"
    },
    poomsaeTitle: {
        fontFamily: Fonts?.sans,
        fontWeight: "bold"
    },
    descriptionContainer: {
        gap: Spacing.three,
        maxWidth: 700,
        alignSelf: "center",
    },
    poomsaeTitleDesc: {

    },
    poomsaeDesc: {
        lineHeight: Spacing.four,
        fontWeight: 400,

    },
    poomsaeLink: {
        padding: Spacing.three,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 6
    },

    videoButton: {
        elevation: 4
    },

    imageContainer: {
        width: "100%",
        maxWidth: 500,
        aspectRatio: 1,
        alignSelf: "center",
    },

    poomsaeImage: {
        width: "100%",
        height: "100%",
    },
    imagePlaceholder: {
        width: "100%",
        height: "100%",
        gap: 12,
        padding: Spacing.three,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25
    },
    placeholderTitle: {
        fontWeight: 600,
        textAlign: "center"
    },
    placeholderDescription: {
        fontWeight: 400,
        textAlign: "center"
    }


});

