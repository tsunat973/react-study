//typesとinterface

export {}
type Element = {
    symbol: string
    readonly atomicNumber: number
    name?: string
}

let elements : Element [] = [
    {symbol: "Li", atomicNumber: 3},
    {symbol: "Na", atomicNumber: 11},
    {symbol: "O", atomicNumber: 8, name: "酸素"}
]

type Compound = {
   formula: string
   elements: Element[]
}

let phosphor: Compound = {
    formula: "BaCa2MgSi2O8",
    elements: [
        {symbol: "Ba", atomicNumber: 56}
    ]
}

function formatElement(el: Element): string {
    if (el.name) {
        return `${el.symbol} ${el.name} (${el.atomicNumber})`;
    }

    return `${el.symbol} (${el.atomicNumber})`;
}

