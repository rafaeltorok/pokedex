const kantoPokedex = {
  region: "Kanto",
  displayName: "Gen I - Kanto",
  dataUrl: "https://pokeapi.co/api/v2/pokemon/?limit=151",
};

const johtoPokedex = {
  region: "Johto",
  displayName: "Gen II - Johto",
  dataUrl: "https://pokeapi.co/api/v2/pokemon?offset=151&limit=100",
};

const hoennPokedex = {
  region: "Hoenn",
  displayName: "Gen III - Hoenn",
  dataUrl: "https://pokeapi.co/api/v2/pokemon?offset=251&limit=135",
};

const sinnohPokedex = {
  region: "Sinnoh",
  displayName: "Gen IV - Sinnoh",
  dataUrl: "https://pokeapi.co/api/v2/pokemon?offset=386&limit=107",
};

const unovaPokedex = {
  region: "Unova",
  displayName: "Gen V - Unova",
  dataUrl: "https://pokeapi.co/api/v2/pokemon?offset=493&limit=156",
};

const kalosPokedex = {
  region: "Kalos",
  displayName: "Gen VI - Kalos",
  dataUrl: "https://pokeapi.co/api/v2/pokemon?offset=649&limit=72",
};

const alolaPokedex = {
  region: "Alola",
  displayName: "Gen VII - Alola",
  dataUrl: "https://pokeapi.co/api/v2/pokemon?offset=721&limit=88",
};

const galarPokedex = {
  region: "Galar",
  displayName: "Gen VIII - Galar",
  dataUrl: "https://pokeapi.co/api/v2/pokemon?offset=809&limit=96",
};

const paldeaPokedex = {
  region: "Paldea",
  displayName: "Gen IX - Paldea",
  dataUrl: "https://pokeapi.co/api/v2/pokemon?offset=905&limit=120",
};

const pokedexGenList = [
  kantoPokedex,
  johtoPokedex,
  hoennPokedex,
  sinnohPokedex,
  unovaPokedex,
  kalosPokedex,
  alolaPokedex,
  galarPokedex,
  paldeaPokedex
];

export default pokedexGenList;
