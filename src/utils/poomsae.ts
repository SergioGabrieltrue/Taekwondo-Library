import { PoomsaeSections, type PoomsaeItem } from "@/data/poomsae";

type PoomsaeCategory = keyof typeof PoomsaeSections;

function isValidCategory(categoria: string): categoria is PoomsaeCategory {
    return Object.hasOwn(PoomsaeSections, categoria)
}

function validateCategory(categoria: string): PoomsaeItem[] | null {
    if (isValidCategory(categoria)) {
        return PoomsaeSections[categoria].data
    }

    return null
}

function validateId(id: string): number | null {
    const regex = /^[0-9]+$/

    if (regex.test(id)) {
        const idNumber = Number(id)
        if (Number.isSafeInteger(idNumber) && idNumber > 0) {
            return idNumber
        }
    }
    return null
}

function findPoomsae( data: PoomsaeItem[] | null, id: number | null): PoomsaeItem | undefined {
        if(data === null || id === null){
            return undefined
        }
        return data.find((poomsae) => poomsae.id === id)
    }

export { findPoomsae, validateCategory, validateId };

