import type { PoomsaeItem } from "@/data/poomsae";
import { useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, useWindowDimensions } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";



type PoomsaeListProps = {
    data: PoomsaeItem[],
    categoria: "pretas" | "coloridas"
}



export default function PoomsaeList({ data, categoria }: PoomsaeListProps) {

    const router = useRouter()
    const {width} = useWindowDimensions()

    const columns = width < 600 ? 1 : width < 1000 ? 2 : 3;

    const handleDetails = (id: number, categoria: PoomsaeListProps["categoria"]) => {
        if (!id) {
            throw new Error("Id não identificado.")
        }
        router.push(`/poomsae/${categoria}/${id}`)
    }

    return (
        <FlatList
            keyExtractor={(item) => item.id.toString()}
            data={data}
            key={columns}
            numColumns={columns}
            columnWrapperStyle={columns > 1 ? { gap: 16 } : undefined}
            
            renderItem={({ item }) => {
                const urlPoomsae = item.videoUrl
                // const idPoomsae = item.id

                return (<Pressable
                    onPress={() => handleDetails(item.id, categoria)}
                    style={styles.cardList} >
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

            }}
        >
        </FlatList>
    )
}

const styles = StyleSheet.create({
    cardList: {
        flex: 1,
    }
    ,
    cardPoomsae: {
        padding: 16,
        marginVertical: 8,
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

