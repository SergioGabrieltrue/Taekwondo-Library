import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";

import {
    findPoomsae,
    validateCategory,
    validateId
} from "@/utils/poomsae";

import PoomsaeDescription from "@/components/poomsae/poomsaeDescription";
import PoomsaeHeader from "@/components/poomsae/poomsaeHeader";
import PoomsaeImage from "@/components/poomsae/poomsaeImage";
import PoomsaeVideo from "@/components/poomsae/poomsaeVideo";

export default function PoomsaeDetails() {
    const theme = useTheme();

    const { id, categoria } = useLocalSearchParams()

    const poomsaeData = typeof categoria === "string" ? validateCategory(categoria) : null
    const idNumber = typeof id === "string" ? validateId(id) : null
    const poomsaeFound = findPoomsae(poomsaeData, idNumber)

    function renderContent() {
        if (poomsaeData === null) {
            return <ThemedText>Categoria não encontrada.</ThemedText>;
        }
        if (idNumber === null) {
            return <ThemedText>Parâmetro de identificador inválido.</ThemedText>
        }
        if (poomsaeFound === undefined) {
            return <ThemedText>Poomsae não listado.</ThemedText>
        }

        return (<ScrollView contentContainerStyle={{
            padding: Spacing.three
        }}>
            <ThemedView style={styles.poomsaeContainer}>
                <PoomsaeHeader nome={poomsaeFound.nome} significado={poomsaeFound.significado} />
                <PoomsaeDescription desc={poomsaeFound.desc} />
                <PoomsaeImage imagem={poomsaeFound.imagem} />
                <PoomsaeVideo videoUrl={poomsaeFound.videoUrl} />
            </ThemedView>
        </ScrollView>
        )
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

            {renderContent()}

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
});

