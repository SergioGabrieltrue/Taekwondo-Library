import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import type { PoomsaeItem } from "@/data/poomsae";
import { useTheme } from "@/hooks/use-theme";
import { Play, VideoOff } from "lucide-react-native";
import { Alert, Linking, Pressable, StyleSheet } from "react-native";

type PoomsaeVideoProps = Pick<PoomsaeItem, "videoUrl">

export default function PoomsaeVideo({ videoUrl }: PoomsaeVideoProps) {

    const theme = useTheme();
    const handlePress = async (url: string) => {
        try {
            await Linking.openURL(url);
        }
        catch (err) {
            Alert.alert(
                "Não foi possível abrir o vídeo",
                "Verifique sua conexão ou tente novamente mais tarde."
            );
        }
    }
    return (
        videoUrl
            ? (
                <Pressable
                    style={({ pressed }) => [
                        styles.poomsaeLink, styles.videoButton,
                        { backgroundColor: pressed ? theme.primaryPressed : theme.primary, }
                    ]} accessibilityHint="Abre o vídeo demonstrativo de Poomsae" accessibilityRole="button"
                    onPress={() => handlePress(videoUrl)}>
                    <Play size={18} color={theme.onPrimary}></Play>
                    <ThemedText style={{ color: theme.onPrimary }}>Assista ao vídeo</ThemedText>
                </Pressable>) :
            (<ThemedView type="backgroundElement" style={styles.poomsaeLink}>
                <VideoOff size={18} color={theme.textSecondary}></VideoOff>
                <ThemedText style={{ color: theme.textSecondary }}>Vídeo indisponível</ThemedText>
            </ThemedView>
            )
    )
}

const styles = StyleSheet.create({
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


})