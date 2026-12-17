import { Spacing } from "@/constants/theme";
import type { PoomsaeItem } from "@/data/poomsae";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

type PoomsaeListProps = {
    data: PoomsaeItem[],
    categoria: "pretas" | "coloridas"
}

export default function PoomsaeList({ data, categoria }: PoomsaeListProps) {

    const router = useRouter()
    const minCardWidth = 200;
    const gap = Spacing.three;

    const [containerWidth, setContainerWidth] = useState(0);

    const availableColumns = Math.floor(
        (containerWidth + gap) / (minCardWidth + gap)
    );

    const columns = Math.max(1, Math.min(3, availableColumns));

    const cardWidth = containerWidth > 0 ? (containerWidth - (columns - 1) * gap) / columns : "100%"

    const handleDetails = (id: number, categoria: PoomsaeListProps["categoria"]) => {
        if (!id) {
            throw new Error("Id não identificado.")
        }
        router.push(`/poomsae/${categoria}/${id}`)
    }

    return (
        <ThemedView style={styles.listContainer}
            onLayout={(event) => {
                console.log(event.nativeEvent.layout.width)
                setContainerWidth(event.nativeEvent.layout.width)
            }}>
            {data.map((item) => {
                const urlPoomsae = item.videoUrl;

                return (<Pressable
                    onPress={() => handleDetails(item.id, categoria)}
                    style={{ width: cardWidth }}
                    key={item.id}>
                    {({ pressed }) => (

                        <ThemedView style={[
                            urlPoomsae ? [styles.cardPoomsae, styles.cardPoomsaeActive,] : styles.cardPoomsae,
                            pressed && styles.cardPoomsaePressed
                        ]}>
                            <ThemedText type="subtitle">
                                {item.nome}
                            </ThemedText>
                            <ThemedText>
                                {`Significado: ${item.significado}`}
                            </ThemedText>
                            {urlPoomsae ?
                                <ThemedText>
                                    {`Vídeo do Poomsae \u25B6`}
                                </ThemedText> :
                                <ThemedText>{`\u26A0\uFE0F Vídeo ainda não disponível.`}</ThemedText>
                            }
                        </ThemedView>
                    )}
                </Pressable>
                )
            })}
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    listContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: Spacing.three,
    },
    cardPoomsae: {
        padding: 16,
        borderWidth: 2,
        borderStyle: 'solid', // Opções: 'solid', 'dotted' ou 'dashed'
        borderColor: '#8E8E93',
        backgroundColor: "#d3d3d3",
        borderRadius: 15,
    }
    ,
    cardPoomsaePressed: {
        backgroundColor: "#e9f87c"
    },
    cardPoomsaeActive: {

        backgroundColor: "#F2F2F7"
    }
});

