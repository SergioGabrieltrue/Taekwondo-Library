import { Spacing } from "@/constants/theme"
import type { PoomsaeItem } from "@/data/poomsae"
import { StyleSheet, useWindowDimensions, View } from "react-native"
import { ThemedText } from "../themed-text"

type PoomsaeDescProps = Pick<PoomsaeItem, "desc">

export default function PoomsaeDescription ({desc} : PoomsaeDescProps){
    const { width } = useWindowDimensions()
    const subtitleSize = width < 400 ? 22 : width < 800 ? 26 : 30;

return(

<View style={styles.descriptionContainer}>
    <ThemedText style={{ fontSize: subtitleSize, lineHeight: subtitleSize * 1.2 }}>
        Sobre este Poomsae
    </ThemedText>
    <ThemedText style={styles.poomsaeDesc}>
        {desc ?? "Descrição ainda não disponível"}
   </ThemedText>
    
</View>
)
}

const styles = StyleSheet.create({
       descriptionContainer: {
            gap: Spacing.three,
            maxWidth: 700,
            alignSelf: "center",
            width: "100%"
        },
    
        poomsaeDesc: {
            lineHeight: Spacing.four,
            fontWeight: 400,
    
        }
})