//配列、ダブル
export {}

let members: string[] = ["taro", "kento"];

members.push("riku", "koike");

members.push(6);

let genso: [string, number] = ["Fe", 26];

let gensos: [string, number][]= [["Li", 1], ["Na", 2], ["O", 16]];

for (const item of gensos ) {
    const [name, num] = item;
    console.log(`${name}: ${num}`);
}