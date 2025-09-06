import os
from PIL import Image

# Pastas de entrada e saída
PASTA_INPUT = "originais"
PASTA_OUTPUT = "formatadas"

# Cria a pasta de saída se não existir
os.makedirs(PASTA_OUTPUT, exist_ok=True)

# Configurações
LARGURA = 1280   # ou 1920 se quiser FullHD
ALTURA = 720
QUALIDADE = 80   # de 0 a 100, 80 é ótimo equilíbrio

def formatar_imagem(caminho_entrada, caminho_saida):
    try:
        img = Image.open(caminho_entrada)

        # Redimensiona mantendo proporção, depois faz crop central para 16:9
        img = img.convert("RGB")
        img.thumbnail((LARGURA, ALTURA))

        # Ajusta proporção 16:9
        largura, altura = img.size
        proporcao_desejada = 16 / 9
        proporcao_atual = largura / altura

        if proporcao_atual > proporcao_desejada:
            # imagem mais larga que 16:9 → corta laterais
            nova_largura = int(altura * proporcao_desejada)
            offset = (largura - nova_largura) // 2
            img = img.crop((offset, 0, offset + nova_largura, altura))
        else:
            # imagem mais alta que 16:9 → corta em cima/baixo
            nova_altura = int(largura / proporcao_desejada)
            offset = (altura - nova_altura) // 2
            img = img.crop((0, offset, largura, offset + nova_altura))

        # Salva em JPG otimizado
        img.save(caminho_saida, "JPEG", quality=QUALIDADE, optimize=True)
        print(f"✅ Convertida: {caminho_saida}")
    except Exception as e:
        print(f"❌ Erro ao processar {caminho_entrada}: {e}")

def main():
    for arquivo in os.listdir(PASTA_INPUT):
        if arquivo.lower().endswith((".jpg", ".jpeg", ".png")):
            entrada = os.path.join(PASTA_INPUT, arquivo)
            saida = os.path.join(PASTA_OUTPUT, os.path.splitext(arquivo)[0] + ".jpg")
            formatar_imagem(entrada, saida)

if __name__ == "__main__":
    main()
