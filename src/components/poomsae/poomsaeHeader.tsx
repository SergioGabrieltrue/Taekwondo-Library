import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Fonts, Spacing } from "@/constants/theme";
import type { PoomsaeItem } from "@/data/poomsae";
import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, useWindowDimensions } from "react-native";

type PoomsaeHeaderProps = Pick<PoomsaeItem, "nome" | "significado">

export default function PoomsaeHeader({ nome, significado }: PoomsaeHeaderProps) {
    const { width } = useWindowDimensions()
    const titleSize = width < 400 ? 36 : width < 800 ? 42 : 48;
    const theme = useTheme();

    return(
    <ThemedView type="primary" style={styles.poomsaeHeader}>
        <ThemedText style={
            [styles.poomsaeTitle, {
                fontSize: titleSize,
                lineHeight: titleSize * 1.2,
                color: theme.onPrimary
            }
            ]
        }>{nome}</ThemedText>
        <ThemedText style={[styles.poomsaeDef, { color: theme.onPrimary }]}>{`Significado • ${significado}`}</ThemedText>
    </ThemedView>
    )
}

const styles = StyleSheet.create({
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
})