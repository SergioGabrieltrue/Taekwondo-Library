import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import type { PoomsaeItem } from "@/data/poomsae";
import { useTheme } from "@/hooks/use-theme";
import { ImageOff } from "lucide-react-native";
import { Image, StyleSheet, View } from "react-native";

type PoomsaeImageProps = Pick<PoomsaeItem, "imagem">

export default function PoomsaeImage({ imagem }: PoomsaeImageProps) {

    const theme = useTheme();
    return (

        <View style={styles.imageContainer}>
            {imagem ? (
                <Image
                    source={imagem}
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
    )
}

const styles = StyleSheet.create({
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

})