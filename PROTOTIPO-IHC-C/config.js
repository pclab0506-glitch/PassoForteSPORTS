/* CONFIGURAÇÃO DA LOJA — atualize catálogo e preços antes de publicar. */
window.STORE_CONFIG = {
  name: "Passo Forte",
  city: "Sena Madureira (AC)",
  timeZone: "America/Rio_Branco",
  // Sugestão inicial: terça a domingo, 14h–22h; segunda fechado. Ajustar com a loja.
  // Use horários 24 h; [] significa fechado. Dias: 0=dom, 1=seg ... 6=sáb.
  hours: {
    0: [{ open: "14:00", close: "22:00" }],
    1: [],
    2: [{ open: "14:00", close: "22:00" }],
    3: [{ open: "14:00", close: "22:00" }],
    4: [{ open: "14:00", close: "22:00" }],
    5: [{ open: "14:00", close: "22:00" }],
    6: [{ open: "14:00", close: "22:00" }]
  },
  maxToppings: 3,
  // Equivalências de referência Nike para calçados masculinos; confirme a grade do modelo.
  shoeSizes: [
    { br: "38", us: "7" },
    { br: "39", us: "7.5" },
    { br: "40", us: "8.5" },
    { br: "41", us: "9.5" },
    { br: "42", us: "10" },
    { br: "43", us: "11" }
  ],
  colorOptions: ["Verde e branco (foto)", "Preto", "Azul-marinho", "Vermelho"],
  // Catálogo demonstrativo; confirme modelos, numeração, estoque e preços com a loja.
  sizes: [
    { id: "tenis-verde", name: "Tênis esportivo verde", detail: "Visual verde e branco para acompanhar seu ritmo", price: 189.90 },
    { id: "running-aero", name: "Tênis Running Aero", detail: "Amortecimento para ir mais longe", price: 249.90 },
    { id: "training-move", name: "Tênis Training Move", detail: "Estabilidade para treinar com confiança", price: 219.90 }
  ],
  toppings: [
    { id: "meias", name: "Meias esportivas", detail: "Conforto para acompanhar o treino", price: 19.90 },
    { id: "palmilha", name: "Palmilha conforto", detail: "Mais maciez a cada passo", price: 24.90 },
    { id: "cadarco", name: "Cadarço extra", detail: "Um toque novo para o seu tênis", price: 12.90 },
    { id: "garrafa", name: "Garrafa esportiva", detail: "Hidratação para levar com você", price: 29.90 },
    { id: "bolsa", name: "Sacola esportiva", detail: "Praticidade para seus acessórios", price: 34.90 },
    { id: "kit-limpeza", name: "Kit de limpeza", detail: "Cuide bem do seu novo par", price: 22.90 }
  ]
};
