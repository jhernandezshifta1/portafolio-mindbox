<script setup lang="ts">
import HelloWorld from './HelloWorld.vue';

</script>

<template>
  <div class="about content">
    <!--cards informativas-->
    <section class="notes">
      <article class="card-w">
        <h1>About</h1>
        <div class="text-box">Herramienta digital diseñada para facilitar el registro, seguimiento y gestión del
          rendimiento académico de los estudiantes.</div>
        <div class="box-w">
          <div class="number">+20</div>
          <p>Propuestas</p>
        </div>
        <div class="box-wh">
          <div class="number">+100</div>
          <p>Ideas</p>
        </div>
        <a class="button wobble" href="#">Conocer proyecto</a>
      </article>
      <article class="card">
        <img src="../assets/images/study.jpg" alt="torre colpatria" />
        <div class="info">
          <div class="txt">
            <h3>Título de la inspiración 1</h3>
            <span class="date">01/01/25 </span>
            <p>Resumen de la inspiración 1</p>
          </div>
          <a class="button" href="#" aria-label="Ver más sobre la inspiración 1">
            <img src="../assets/images/icon-moreview.svg" alt="">
          </a>
        </div>
      </article>
    </section>
    <section class="info-boxes">
      <article class="box-notes">
        <img src="../assets/images/books.png" alt="books" />
        <h2>Ponderación</h2>
        <p>Cuando seleccionas los materiales de tu curso, siempre suponemos que todos tienen el mismo valor, pero es
          algo que puedes ajustar.</p>
        <a class="button wobble" href="#">Ver más</a>
      </article>
      <article class="box-notes">
        <img src="../assets/images/coding.png" alt="books" />
        <h2>Calificación</h2>
        <p>Las calificaciones se expresan típicamente en una escala numérica, aunque algunas instituciones también
          utilizan letras.</p>
        <a class="button wobble" href="#">Ver más</a>
      </article>
      <article class="box-notes">
        <img src="../assets/images/computer.png" alt="books" />
        <h2>Retroalimentación</h2>
        <p>Es el proceso de proporcionar información a un estudiante sobre su desempeño, con el objetivo de ayudarle a
          mejorar su aprendizaje.</p>
        <a class="button wobble" href="#">Ver más</a>
      </article>
    </section>
  </div>
</template>