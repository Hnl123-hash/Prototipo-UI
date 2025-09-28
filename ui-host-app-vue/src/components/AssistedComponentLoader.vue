<template>
  <div ref="containerRef">Carregando componente assistido...</div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

const containerRef = ref<HTMLDivElement | null>(null);
let unmountComponent: (() => void) | null = null; // Variável para guardar a função de desmontagem

onMounted(async () => {
  if (!containerRef.value) return;

  try {
    // 1. Faz o fetch da versão STANDALONE (sem o header customizado)
    const apiUrl = `http://localhost:3001/api/componente-assistido/ProductCard`;
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "X-Client-Framework": "vue",
      },
    });
    if (!response.ok) throw new Error("Falha ao buscar componente");
    const componentCode = await response.text();

    const blob = new Blob([componentCode], { type: "application/javascript" });
    const objectUrl = URL.createObjectURL(blob);

    // 2. Importa o módulo que agora contém a função 'mount'
    const module = await import(/* @vite-ignore */ objectUrl);

    URL.revokeObjectURL(objectUrl);

    // 3. CHAMA A FUNÇÃO DE MONTAGEM, delegando a renderização para o próprio componente
    if (module.mount && containerRef.value) {
      containerRef.value.innerHTML = "";
      // A função mount retorna uma função para desmontar, que guardamos.
      unmountComponent = module.mount(containerRef.value);
    } else {
      throw new Error("O módulo assistido não exportou uma função 'mount'.");
    }
  } catch (error) {
    console.error("Erro ao carregar componente assistido:", error);
    if (containerRef.value) {
      containerRef.value.innerText = "Falha ao carregar o componente.";
    }
  }
});

// Hook do Vue que roda quando o componente está prestes a ser destruído
onUnmounted(() => {
  // Se tivermos uma função de desmontagem, a chamamos para limpar o React.
  if (unmountComponent) {
    unmountComponent();
  }
});
</script>
