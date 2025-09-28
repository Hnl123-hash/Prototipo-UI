<template>
  <header>
    <img
      alt="Vue logo"
      class="logo"
      src="./assets/logo.svg"
      width="125"
      height="125"
    />
    <div class="wrapper">
      <h1>Host Vue.js</h1>
    </div>
  </header>

  <main>
    <div class="selection-display">
      <p v-if="selectedPokemon">
        (Host Vue) Você selecionou no componente assistido:
        <strong>{{ selectedPokemon.name.toUpperCase() }}</strong>
      </p>
      <p v-else>
        (Host Vue) O componente React será carregado abaixo. Clique em um
        Pokémon.
      </p>
    </div>

    <hr />

    <AssistedComponentLoader />
  </main>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import AssistedComponentLoader from "./components/AssistedComponentLoader.vue";

interface PokemonData {
  id: number;
  name: string;
}

// Estado reativo do Vue para guardar os dados do evento
const selectedPokemon = ref<PokemonData | null>(null);

// Função que será chamada quando o evento for capturado
const handlePokemonSelection = (event: CustomEvent<PokemonData>) => {
  console.log("Evento do React capturado pelo Host Vue!", event.detail);
  selectedPokemon.value = event.detail; // Atualiza o estado do Vue
};

// Adiciona o listener quando o componente App é montado
onMounted(() => {
  window.addEventListener(
    "assistido:pokemon:selecionado",
    handlePokemonSelection as EventListener
  );
});

// Remove o listener quando o componente App é desmontado para evitar vazamentos de memória
onUnmounted(() => {
  window.removeEventListener(
    "assistido:pokemon:selecionado",
    handlePokemonSelection as EventListener
  );
});
</script>

<style scoped>
/* ... (estilos do Vue) ... */
.selection-display {
  margin: 20px;
  padding: 20px;
  border: 1px dashed #42b883;
  border-radius: 8px;
  background-color: #f0f8f5;
}
</style>
