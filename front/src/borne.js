let lecteur;
let ecrivain;

export async function ouvrirBorne() {
  const port = await navigator.serial.requestPort();
  await port.open({ baudRate: 9600 });
  lecteur = port.readable.getReader();
  ecrivain = port.writable.getWriter();
}

export async function ecouterBorne(afficherVote) {
  while (true) {
    const message = await lecteur.read();
    const texte = new TextDecoder().decode(message.value);

    if (texte.includes("1")) afficherVote(1);
    if (texte.includes("2")) afficherVote(2);
    if (texte.includes("3")) afficherVote(3);
  }
}

export function envoyerVote(id) {
  const texte = String(id);
  ecrivain.write(new TextEncoder().encode(texte));
}
